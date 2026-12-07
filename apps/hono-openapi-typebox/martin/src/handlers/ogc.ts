import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CollectionSchema,
  CollectionsSchema,
  ConformanceSchema,
  LandingPageSchema,
  StylesSchema,
  TileMatrixSetSchema,
  TileMatrixSetsSchema,
  TileSetSchema,
  TileSetsSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ogcHandler = new Hono()
  .get(
    '/ogc',
    describeRoute({
      operationId: 'getLandingPage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LandingPageSchema)) },
          },
          description: 'OGC API landing page',
        },
      },
      summary: 'The OGC API landing page, at `/ogc` and `/ogc/`.',
      tags: ['crate::srv::ogcapi'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/api',
    describeRoute({
      operationId: 'getAPI',
      responses: {
        '200': {
          content: { 'application/vnd.oai.openapi+json;version=3.1': {}, 'text/html': {} },
          description:
            'OpenAPI 3.1 definition of the OGC API paths this server answers, or an HTML page showing it',
        },
      },
      summary:
        "The OGC API part of Martin's `OpenAPI` 3.1 definition, as JSON or, for clients preferring HTML, as a page showing it.",
      tags: ['crate::srv::ogcapi'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/collections',
    describeRoute({
      operationId: 'getCollectionsList',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CollectionsSchema)) },
          },
          description: 'Every tile source on a tile matrix set with an OGC definition',
        },
      },
      summary: 'Every tile source on a tile matrix set with an OGC definition, as a collection.',
      tags: ['crate::srv::ogcapi'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/collections/:collection_id',
    describeRoute({
      operationId: 'getCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CollectionSchema)) },
          },
          description: 'Collection',
        },
        '404': { description: 'No such collection' },
      },
      summary: 'One collection.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/collections/:collection_id/map',
    describeRoute({
      operationId: 'ogc.collection.getMap',
      responses: {
        '200': {
          content: { 'image/jpeg': {}, 'image/png': {}, 'image/tiff; application=geotiff': {} },
          description: 'Map of the collection',
        },
        '400': { description: 'Invalid map parameters' },
        '404': { description: "No such collection, or it can't be drawn as a map" },
        '406': { description: 'No supported map format in Accept header' },
      },
      summary: 'A raster collection rendered as a map.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          width: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) <= 2147483647,
                    () => 'must be <= 2147483647',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          height: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) <= 2147483647,
                    () => 'must be <= 2147483647',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          bbox: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          'bbox-crs': Type.Optional(Type.Union([Type.String(), Type.Null()])),
          center: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          'center-crs': Type.Optional(Type.Union([Type.String(), Type.Null()])),
          'scale-denominator': Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/collections/:collection_id/tiles',
    describeRoute({
      operationId: 'ogc.collection.vector.getTileSetsList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TileSetsSchema)) } },
          description: 'Tilesets of the collection',
        },
        '404': { description: 'No such collection' },
      },
      summary: 'The tilesets of one collection, one per tile matrix set it is served on.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/collections/:collection_id/tiles/:tile_matrix_set_id',
    describeRoute({
      operationId: 'ogc.collection.vector.getTileSet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TileSetSchema)) } },
          description: 'Tileset metadata with the tile URL template',
        },
        '404': { description: 'No such collection or tileset' },
      },
      summary: 'The metadata of one tileset, with the template of its tile URLs.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ collection_id: Type.String(), tile_matrix_set_id: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/collections/:collection_id/tiles/:tile_matrix_set_id/:tile_matrix/:tile_row/:tile_col',
    describeRoute({
      operationId: 'ogc.collection.vector.getTile',
      responses: {
        '200': { description: 'Encoded vector or raster tile' },
        '204': { description: 'Source returned an empty tile' },
        '304': { description: 'ETag matched If-None-Match' },
        '404': { description: 'No such collection, tileset or tile' },
        '406': { description: 'No supported tile format in Accept header' },
      },
      summary:
        'One tile of a collection, answered as the `/{source_ids}/{z}/{x}/{y}` route answers it.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Type.String(),
          tile_matrix_set_id: Type.String(),
          tile_matrix: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          tile_row: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          tile_col: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/conformance',
    describeRoute({
      operationId: 'getConformance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConformanceSchema)) },
          },
          description: 'Conformance classes the OGC API implements',
        },
      },
      summary: 'The conformance classes the OGC API implements.',
      tags: ['crate::srv::ogcapi'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/map',
    describeRoute({
      operationId: 'ogc.dataset.getMap',
      responses: {
        '200': {
          content: { 'image/jpeg': {}, 'image/png': {}, 'image/tiff; application=geotiff': {} },
          description: 'Map of the dataset',
        },
        '400': { description: "Invalid map parameters, or a collection that can't be drawn" },
      },
      summary:
        'The collections of the dataset drawn as one map, in the order `collections` names them.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          width: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) <= 2147483647,
                    () => 'must be <= 2147483647',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          height: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) <= 2147483647,
                    () => 'must be <= 2147483647',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          bbox: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          'bbox-crs': Type.Optional(Type.Union([Type.String(), Type.Null()])),
          center: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          'center-crs': Type.Optional(Type.Union([Type.String(), Type.Null()])),
          'scale-denominator': Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          collections: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/map/tiles',
    describeRoute({
      operationId: 'ogc.dataset.map.getTileSetsList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TileSetsSchema)) } },
          description: 'Map tilesets of all collections drawn together',
        },
      },
      summary: 'The map tilesets of all collections drawn together.',
      tags: ['crate::srv::ogcapi'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/map/tiles/:tile_matrix_set_id',
    describeRoute({
      operationId: 'ogc.dataset.map.getTileSet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TileSetSchema)) } },
          description: 'Map tileset metadata with the tile URL template',
        },
        '404': { description: 'No such tileset' },
      },
      summary: 'The map tileset of all collections drawn together, on `WebMercatorQuad`.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tile_matrix_set_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/map/tiles/:tile_matrix_set_id/:tile_matrix/:tile_row/:tile_col',
    describeRoute({
      operationId: 'ogc.dataset.map.getTile',
      responses: {
        '200': {
          content: { 'image/jpeg': {}, 'image/png': {}, 'image/tiff; application=geotiff': {} },
          description: 'Map tile of all collections drawn together',
        },
        '404': { description: 'No such tileset or tile' },
        '406': { description: 'No supported image format in Accept header' },
      },
      summary: 'A map tile of all collections drawn together.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tile_matrix_set_id: Type.String(),
          tile_matrix: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          tile_row: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          tile_col: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/styles',
    describeRoute({
      operationId: 'ogc.dataset.getStyles',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StylesSchema)) } },
          description: 'Every style Martin serves',
        },
      },
      summary: 'Every style Martin serves.',
      tags: ['crate::srv::ogcapi'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/styles/:style_id',
    describeRoute({
      description: 'Alias of `/style/{style_id}`, as OGC API - Styles.',
      operationId: 'ogc.dataset.getStyle',
      responses: {
        '200': {
          content: { 'application/json': {} },
          description: 'MapLibre Style Spec JSON document',
        },
        '400': { description: 'Style file is malformed' },
        '404': { description: 'No matching style' },
      },
      tags: ['crate::srv'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ style_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/styles/:style_id/map',
    describeRoute({
      operationId: 'ogc.dataset.style.getMap',
      responses: {
        '200': {
          content: { 'image/jpeg': {}, 'image/png': {}, 'image/tiff; application=geotiff': {} },
          description: 'Map of the style',
        },
        '400': { description: 'Invalid map parameters' },
        '404': { description: 'No such style' },
        '406': { description: 'No supported map format in Accept header' },
      },
      summary: 'A style rendered as a map.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ style_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          width: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) <= 2147483647,
                    () => 'must be <= 2147483647',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          height: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) <= 2147483647,
                    () => 'must be <= 2147483647',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          bbox: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          'bbox-crs': Type.Optional(Type.Union([Type.String(), Type.Null()])),
          center: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          'center-crs': Type.Optional(Type.Union([Type.String(), Type.Null()])),
          'scale-denominator': Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/styles/:style_id/map/tiles',
    describeRoute({
      operationId: 'ogc.dataset.style.map.getTileSetsList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TileSetsSchema)) } },
          description: 'Map tilesets of the style',
        },
        '404': { description: 'No such style' },
      },
      summary: 'The map tilesets of a style.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ style_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/styles/:style_id/map/tiles/:tile_matrix_set_id',
    describeRoute({
      operationId: 'ogc.dataset.style.map.getTileSet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TileSetSchema)) } },
          description: 'Map tileset metadata with the tile URL template',
        },
        '404': { description: 'No such style or tileset' },
      },
      summary: 'The map tileset of a style on `WebMercatorQuad`.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ style_id: Type.String(), tile_matrix_set_id: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/styles/:style_id/map/tiles/:tile_matrix_set_id/:tile_matrix/:tile_row/:tile_col',
    describeRoute({
      operationId: 'ogc.dataset.style.map.getTile',
      responses: {
        '200': {
          content: { 'image/jpeg': {}, 'image/png': {}, 'image/tiff; application=geotiff': {} },
          description: 'Map tile of the style',
        },
        '404': { description: 'No such style, tileset or tile' },
        '406': { description: 'No supported image format in Accept header' },
      },
      summary: 'A map tile of a style.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          style_id: Type.String(),
          tile_matrix_set_id: Type.String(),
          tile_matrix: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          tile_row: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          tile_col: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/tileMatrixSets',
    describeRoute({
      operationId: 'getTileMatrixSetsList',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TileMatrixSetsSchema)) },
          },
          description: 'Tile matrix sets of the served sources',
        },
      },
      summary: 'The tile matrix sets of the served sources.',
      tags: ['crate::srv::ogcapi'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/tileMatrixSets/:tile_matrix_set_id',
    describeRoute({
      operationId: 'getTileMatrixSet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TileMatrixSetSchema)) },
          },
          description: 'Tile matrix set definition',
        },
        '404': { description: 'No served grid with this ID has an OGC definition' },
      },
      summary: 'The definition of one tile matrix set.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tile_matrix_set_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
