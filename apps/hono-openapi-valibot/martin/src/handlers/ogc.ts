import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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

export const ogcHandler = new Hono()
  .get(
    '/ogc',
    describeRoute({
      operationId: 'getLandingPage',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LandingPageSchema) } },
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
          content: { 'application/json': { schema: resolver(CollectionsSchema) } },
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
          content: { 'application/json': { schema: resolver(CollectionSchema) } },
          description: 'Collection',
        },
        '404': { description: 'No such collection' },
      },
      summary: 'One collection.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator('param', v.object({ collection_id: v.string() })),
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
    validator('param', v.object({ collection_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          width: v.pipe(
            v.unknown(),
            v.metadata({ format: 'int32', minimum: 0, type: ['integer', 'null'] }),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
            ),
          ),
          height: v.pipe(
            v.unknown(),
            v.metadata({ format: 'int32', minimum: 0, type: ['integer', 'null'] }),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
            ),
          ),
          bbox: v.nullable(v.string()),
          'bbox-crs': v.nullable(v.string()),
          center: v.nullable(v.string()),
          'center-crs': v.nullable(v.string()),
          'scale-denominator': v.pipe(
            v.unknown(),
            v.metadata({ format: 'double', type: ['number', 'null'] }),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', format: 'double' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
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
          content: { 'application/json': { schema: resolver(TileSetsSchema) } },
          description: 'Tilesets of the collection',
        },
        '404': { description: 'No such collection' },
      },
      summary: 'The tilesets of one collection, one per tile matrix set it is served on.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator('param', v.object({ collection_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/collections/:collection_id/tiles/:tile_matrix_set_id',
    describeRoute({
      operationId: 'ogc.collection.vector.getTileSet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TileSetSchema) } },
          description: 'Tileset metadata with the tile URL template',
        },
        '404': { description: 'No such collection or tileset' },
      },
      summary: 'The metadata of one tileset, with the template of its tile URLs.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator('param', v.object({ collection_id: v.string(), tile_matrix_set_id: v.string() })),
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
      v.object({
        collection_id: v.string(),
        tile_matrix_set_id: v.string(),
        tile_matrix: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        tile_row: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        tile_col: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/conformance',
    describeRoute({
      operationId: 'getConformance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConformanceSchema) } },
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
      v.partial(
        v.object({
          width: v.pipe(
            v.unknown(),
            v.metadata({ format: 'int32', minimum: 0, type: ['integer', 'null'] }),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
            ),
          ),
          height: v.pipe(
            v.unknown(),
            v.metadata({ format: 'int32', minimum: 0, type: ['integer', 'null'] }),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
            ),
          ),
          bbox: v.nullable(v.string()),
          'bbox-crs': v.nullable(v.string()),
          center: v.nullable(v.string()),
          'center-crs': v.nullable(v.string()),
          'scale-denominator': v.pipe(
            v.unknown(),
            v.metadata({ format: 'double', type: ['number', 'null'] }),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', format: 'double' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          collections: v.nullable(v.string()),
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
          content: { 'application/json': { schema: resolver(TileSetsSchema) } },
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
          content: { 'application/json': { schema: resolver(TileSetSchema) } },
          description: 'Map tileset metadata with the tile URL template',
        },
        '404': { description: 'No such tileset' },
      },
      summary: 'The map tileset of all collections drawn together, on `WebMercatorQuad`.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator('param', v.object({ tile_matrix_set_id: v.string() })),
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
      v.object({
        tile_matrix_set_id: v.string(),
        tile_matrix: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        tile_row: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        tile_col: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/styles',
    describeRoute({
      operationId: 'ogc.dataset.getStyles',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StylesSchema) } },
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
    validator('param', v.object({ style_id: v.string() })),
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
    validator('param', v.object({ style_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          width: v.pipe(
            v.unknown(),
            v.metadata({ format: 'int32', minimum: 0, type: ['integer', 'null'] }),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
            ),
          ),
          height: v.pipe(
            v.unknown(),
            v.metadata({ format: 'int32', minimum: 0, type: ['integer', 'null'] }),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
            ),
          ),
          bbox: v.nullable(v.string()),
          'bbox-crs': v.nullable(v.string()),
          center: v.nullable(v.string()),
          'center-crs': v.nullable(v.string()),
          'scale-denominator': v.pipe(
            v.unknown(),
            v.metadata({ format: 'double', type: ['number', 'null'] }),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', format: 'double' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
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
          content: { 'application/json': { schema: resolver(TileSetsSchema) } },
          description: 'Map tilesets of the style',
        },
        '404': { description: 'No such style' },
      },
      summary: 'The map tilesets of a style.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator('param', v.object({ style_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/styles/:style_id/map/tiles/:tile_matrix_set_id',
    describeRoute({
      operationId: 'ogc.dataset.style.map.getTileSet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TileSetSchema) } },
          description: 'Map tileset metadata with the tile URL template',
        },
        '404': { description: 'No such style or tileset' },
      },
      summary: 'The map tileset of a style on `WebMercatorQuad`.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator('param', v.object({ style_id: v.string(), tile_matrix_set_id: v.string() })),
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
      v.object({
        style_id: v.string(),
        tile_matrix_set_id: v.string(),
        tile_matrix: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        tile_row: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        tile_col: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/tileMatrixSets',
    describeRoute({
      operationId: 'getTileMatrixSetsList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TileMatrixSetsSchema) } },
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
          content: { 'application/json': { schema: resolver(TileMatrixSetSchema) } },
          description: 'Tile matrix set definition',
        },
        '404': { description: 'No served grid with this ID has an OGC definition' },
      },
      summary: 'The definition of one tile matrix set.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator('param', v.object({ tile_matrix_set_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
