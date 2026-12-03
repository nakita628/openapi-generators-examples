import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LandingPageSchema)) },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CollectionsSchema)) },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CollectionSchema)) },
          },
          description: 'Collection',
        },
        '404': { description: 'No such collection' },
      },
      summary: 'One collection.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          width: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
            ),
          ),
          height: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
            ),
          ),
          bbox: Schema.optionalKey(Schema.NullOr(Schema.String)),
          'bbox-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
          center: Schema.optionalKey(Schema.NullOr(Schema.String)),
          'center-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
          'scale-denominator': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TileSetsSchema)) },
          },
          description: 'Tilesets of the collection',
        },
        '404': { description: 'No such collection' },
      },
      summary: 'The tilesets of one collection, one per tile matrix set it is served on.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/collections/:collection_id/tiles/:tile_matrix_set_id',
    describeRoute({
      operationId: 'ogc.collection.vector.getTileSet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TileSetSchema)) },
          },
          description: 'Tileset metadata with the tile URL template',
        },
        '404': { description: 'No such collection or tileset' },
      },
      summary: 'The metadata of one tileset, with the template of its tile URLs.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.String, tile_matrix_set_id: Schema.String }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String,
          tile_matrix_set_id: Schema.String,
          tile_matrix: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          tile_row: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          tile_col: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConformanceSchema)) },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          width: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
            ),
          ),
          height: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
            ),
          ),
          bbox: Schema.optionalKey(Schema.NullOr(Schema.String)),
          'bbox-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
          center: Schema.optionalKey(Schema.NullOr(Schema.String)),
          'center-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
          'scale-denominator': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          collections: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TileSetsSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TileSetSchema)) },
          },
          description: 'Map tileset metadata with the tile URL template',
        },
        '404': { description: 'No such tileset' },
      },
      summary: 'The map tileset of all collections drawn together, on `WebMercatorQuad`.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tile_matrix_set_id: Schema.String })),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tile_matrix_set_id: Schema.String,
          tile_matrix: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          tile_row: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          tile_col: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StylesSchema)) },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          width: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
            ),
          ),
          height: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
            ),
          ),
          bbox: Schema.optionalKey(Schema.NullOr(Schema.String)),
          'bbox-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
          center: Schema.optionalKey(Schema.NullOr(Schema.String)),
          'center-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
          'scale-denominator': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TileSetsSchema)) },
          },
          description: 'Map tilesets of the style',
        },
        '404': { description: 'No such style' },
      },
      summary: 'The map tilesets of a style.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/styles/:style_id/map/tiles/:tile_matrix_set_id',
    describeRoute({
      operationId: 'ogc.dataset.style.map.getTileSet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TileSetSchema)) },
          },
          description: 'Map tileset metadata with the tile URL template',
        },
        '404': { description: 'No such style or tileset' },
      },
      summary: 'The map tileset of a style on `WebMercatorQuad`.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ style_id: Schema.String, tile_matrix_set_id: Schema.String }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          style_id: Schema.String,
          tile_matrix_set_id: Schema.String,
          tile_matrix: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          tile_row: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          tile_col: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TileMatrixSetsSchema)),
            },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TileMatrixSetSchema)),
            },
          },
          description: 'Tile matrix set definition',
        },
        '404': { description: 'No served grid with this ID has an OGC definition' },
      },
      summary: 'The definition of one tile matrix set.',
      tags: ['crate::srv::ogcapi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tile_matrix_set_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
