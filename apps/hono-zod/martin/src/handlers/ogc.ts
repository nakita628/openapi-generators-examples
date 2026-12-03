import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ogcHandler = new Hono()
  .get('/ogc', (c) => { throw new Error('Not implemented') })
  .get('/ogc/api', (c) => { throw new Error('Not implemented') })
  .get('/ogc/collections', (c) => { throw new Error('Not implemented') })
  .get(
    '/ogc/collections/:collection_id',
    sValidator('param', z.object({ collection_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/collections/:collection_id/map',
    sValidator('param', z.object({ collection_id: z.string() })),
    sValidator(
      'query',
      z.object({
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(0),
              )
              .nullable(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(0),
              )
              .nullable(),
          )
          .exactOptional(),
        bbox: z.string().nullable().exactOptional(),
        'bbox-crs': z.string().nullable().exactOptional(),
        center: z.string().nullable().exactOptional(),
        'center-crs': z.string().nullable().exactOptional(),
        'scale-denominator': z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/collections/:collection_id/tiles',
    sValidator('param', z.object({ collection_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/collections/:collection_id/tiles/:tile_matrix_set_id',
    sValidator('param', z.object({ collection_id: z.string(), tile_matrix_set_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/collections/:collection_id/tiles/:tile_matrix_set_id/:tile_matrix/:tile_row/:tile_col',
    sValidator(
      'param',
      z.object({
        collection_id: z.string(),
        tile_matrix_set_id: z.string(),
        tile_matrix: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        ),
        tile_row: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        ),
        tile_col: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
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
      z.object({
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(0),
              )
              .nullable(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(0),
              )
              .nullable(),
          )
          .exactOptional(),
        bbox: z.string().nullable().exactOptional(),
        'bbox-crs': z.string().nullable().exactOptional(),
        center: z.string().nullable().exactOptional(),
        'center-crs': z.string().nullable().exactOptional(),
        'scale-denominator': z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable(),
          )
          .exactOptional(),
        collections: z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ogc/map/tiles', (c) => { throw new Error('Not implemented') })
  .get(
    '/ogc/map/tiles/:tile_matrix_set_id',
    sValidator('param', z.object({ tile_matrix_set_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/map/tiles/:tile_matrix_set_id/:tile_matrix/:tile_row/:tile_col',
    sValidator(
      'param',
      z.object({
        tile_matrix_set_id: z.string(),
        tile_matrix: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        ),
        tile_row: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        ),
        tile_col: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ogc/styles', (c) => { throw new Error('Not implemented') })
  .get('/ogc/styles/:style_id', sValidator('param', z.object({ style_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ogc/styles/:style_id/map',
    sValidator('param', z.object({ style_id: z.string() })),
    sValidator(
      'query',
      z.object({
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(0),
              )
              .nullable(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(0),
              )
              .nullable(),
          )
          .exactOptional(),
        bbox: z.string().nullable().exactOptional(),
        'bbox-crs': z.string().nullable().exactOptional(),
        center: z.string().nullable().exactOptional(),
        'center-crs': z.string().nullable().exactOptional(),
        'scale-denominator': z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/styles/:style_id/map/tiles',
    sValidator('param', z.object({ style_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/styles/:style_id/map/tiles/:tile_matrix_set_id',
    sValidator('param', z.object({ style_id: z.string(), tile_matrix_set_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ogc/styles/:style_id/map/tiles/:tile_matrix_set_id/:tile_matrix/:tile_row/:tile_col',
    sValidator(
      'param',
      z.object({
        style_id: z.string(),
        tile_matrix_set_id: z.string(),
        tile_matrix: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        ),
        tile_row: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        ),
        tile_col: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ogc/tileMatrixSets', (c) => { throw new Error('Not implemented') })
  .get(
    '/ogc/tileMatrixSets/:tile_matrix_set_id',
    sValidator('param', z.object({ tile_matrix_set_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
