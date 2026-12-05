import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    sValidator(
      'query',
      z.object({
        bbox: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  ),
                )
                .length(4),
            ),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  ),
                )
                .length(6),
            ),
          ])
          .exactOptional(),
        datetime: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId',
    sValidator('param', z.object({ collectionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/position',
    sValidator('query', z.object({ coords: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/position',
    sValidator(
      'json',
      z.object({
        coords: z.string().meta({ description: 'Well Known Text Point definition' }),
        z: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        crs: z.string().exactOptional(),
        f: z.string().exactOptional(),
        limit: z.number().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/radius',
    sValidator(
      'query',
      z.object({
        coords: z.string(),
        within: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        'within-units': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/radius',
    sValidator(
      'json',
      z.object({
        coords: z.string().meta({ description: 'Well Known Text Point definition' }),
        within: z.number(),
        'within-units': z.string(),
        z: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        crs: z.string().exactOptional(),
        f: z.string().exactOptional(),
        limit: z.number().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/area',
    sValidator(
      'query',
      z.object({
        coords: z.string(),
        z: z.string().exactOptional(),
        'parameter-name': z.string().exactOptional(),
        crs: z.string().exactOptional(),
        'resolution-x': z.string().exactOptional(),
        'resolution-y': z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/area',
    sValidator(
      'json',
      z.object({
        coords: z.string().meta({ description: 'Well Known Text Polygon definition' }),
        z: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        crs: z.string().exactOptional(),
        'resolution-x': z.string().exactOptional(),
        'resolution-y': z.string().exactOptional(),
        f: z.string().exactOptional(),
        limit: z.number().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/cube',
    sValidator(
      'query',
      z.object({
        bbox: z.union([
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
              )
              .length(4),
          ),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
              )
              .length(6),
          ),
        ]),
        z: z.string().exactOptional(),
        'resolution-z': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/cube',
    sValidator(
      'json',
      z.object({
        bbox: z.string(),
        z: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        crs: z.string().exactOptional(),
        f: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/collections/:collectionId/trajectory', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections/:collectionId/trajectory',
    sValidator(
      'json',
      z.object({
        coords: z.string().meta({ description: 'Well Known Text LineString definition' }),
        z: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        crs: z.string().exactOptional(),
        f: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/corridor',
    sValidator(
      'query',
      z.object({
        coords: z.string(),
        'corridor-width': z.string(),
        'width-units': z.string(),
        'corridor-height': z.string(),
        'height-units': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/corridor',
    sValidator(
      'json',
      z.object({
        coords: z.string().meta({ description: 'Well Known Text LineString definition' }),
        z: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        'corridor-width': z.string(),
        'width-units': z.string(),
        'corridor-height': z.string(),
        'height-units': z.string(),
        'resolution-x': z.string().exactOptional(),
        'resolution-y': z.string().exactOptional(),
        crs: z.string().exactOptional(),
        f: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/collections/:collectionId/items', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections/:collectionId/items',
    sValidator('json', z.object({ bbox: z.string(), datetime: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/items/:itemId',
    sValidator('param', z.object({ itemId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/collections/:collectionId/items/:itemId', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances/:instanceId/position', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/position', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances/:instanceId/radius', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/radius', (c) => { throw new Error('Not implemented') })
  .get(
    '/collections/:collectionId/instances/:instanceId/area',
    sValidator('param', z.object({ instanceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/collections/:collectionId/instances/:instanceId/area', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances/:instanceId/cube', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/cube', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances/:instanceId/trajectory', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/trajectory', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances/:instanceId/corridor', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/corridor', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/locations', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections/:collectionId/locations',
    sValidator(
      'json',
      z.object({
        bbox: z.string().exactOptional(),
        datetime: z.string().exactOptional(),
        limit: z.number().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/locations/:locationId',
    sValidator('param', z.object({ locationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/locations/:locationId',
    sValidator(
      'json',
      z.object({
        datetime: z.string().exactOptional(),
        'parameter-name': z.array(z.string()).exactOptional(),
        crs: z.string().exactOptional(),
        f: z.string().exactOptional(),
        limit: z.number().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/collections/:collectionId/instances/:instanceId/locations', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/locations', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances/:instanceId/locations/:locationId', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/locations/:locationId', (c) => { throw new Error('Not implemented') })
