import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const ogcHandler = new Hono()
  .get('/ogc', (c) => { throw new Error('Not implemented') })
  .get('/ogc/api', (c) => { throw new Error('Not implemented') })
  .get('/ogc/collections', (c) => { throw new Error('Not implemented') })
  .get(
    '/ogc/collections/:collection_id',
    sValidator('param', v.object({ collection_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/collections/:collection_id/map',
    sValidator('param', v.object({ collection_id: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ collection_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/collections/:collection_id/tiles/:tile_matrix_set_id',
    sValidator('param', v.object({ collection_id: v.string(), tile_matrix_set_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/collections/:collection_id/tiles/:tile_matrix_set_id/:tile_matrix/:tile_row/:tile_col',
    sValidator(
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
  .get('/ogc/conformance', (c) => { throw new Error('Not implemented') })
  .get(
    '/ogc/map',
    sValidator(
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
  .get('/ogc/map/tiles', (c) => { throw new Error('Not implemented') })
  .get(
    '/ogc/map/tiles/:tile_matrix_set_id',
    sValidator('param', v.object({ tile_matrix_set_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/map/tiles/:tile_matrix_set_id/:tile_matrix/:tile_row/:tile_col',
    sValidator(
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
  .get('/ogc/styles', (c) => { throw new Error('Not implemented') })
  .get('/ogc/styles/:style_id', sValidator('param', v.object({ style_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ogc/styles/:style_id/map',
    sValidator('param', v.object({ style_id: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ style_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/styles/:style_id/map/tiles/:tile_matrix_set_id',
    sValidator('param', v.object({ style_id: v.string(), tile_matrix_set_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/styles/:style_id/map/tiles/:tile_matrix_set_id/:tile_matrix/:tile_row/:tile_col',
    sValidator(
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
  .get('/ogc/tileMatrixSets', (c) => { throw new Error('Not implemented') })
  .get(
    '/ogc/tileMatrixSets/:tile_matrix_set_id',
    sValidator('param', v.object({ tile_matrix_set_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
