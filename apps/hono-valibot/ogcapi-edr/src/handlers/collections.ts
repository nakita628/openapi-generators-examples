import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    sValidator(
      'query',
      v.partial(
        v.object({
          bbox: v.pipe(
            v.unknown(),
            v.metadata({
              oneOf: [
                { items: { type: 'number' }, type: 'array', minItems: 4, maxItems: 4 },
                { items: { type: 'number' }, type: 'array', minItems: 6, maxItems: 6 },
              ],
            }),
            v.union([
              v.pipe(
                v.unknown(),
                v.metadata({ items: { type: 'number' }, type: 'array', minItems: 4, maxItems: 4 }),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                ),
                v.length(4),
              ),
              v.pipe(
                v.unknown(),
                v.metadata({ items: { type: 'number' }, type: 'array', minItems: 6, maxItems: 6 }),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                ),
                v.length(6),
              ),
            ]),
          ),
          datetime: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId',
    sValidator('param', v.object({ collectionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/position',
    sValidator('query', v.object({ coords: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/position',
    sValidator(
      'json',
      v.object({
        coords: v.pipe(v.string(), v.description('Well Known Text Point definition')),
        z: v.optional(v.string()),
        datetime: v.optional(v.string()),
        'parameter-name': v.optional(v.array(v.string())),
        crs: v.optional(v.string()),
        f: v.optional(v.string()),
        limit: v.optional(v.number()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/radius',
    sValidator(
      'query',
      v.object({
        coords: v.string(),
        within: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        'within-units': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/radius',
    sValidator(
      'json',
      v.object({
        coords: v.pipe(v.string(), v.description('Well Known Text Point definition')),
        within: v.number(),
        'within-units': v.string(),
        z: v.optional(v.string()),
        datetime: v.optional(v.string()),
        'parameter-name': v.optional(v.array(v.string())),
        crs: v.optional(v.string()),
        f: v.optional(v.string()),
        limit: v.optional(v.number()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/area',
    sValidator(
      'query',
      v.object({
        coords: v.string(),
        z: v.optional(v.string()),
        'parameter-name': v.optional(v.string()),
        crs: v.optional(v.string()),
        'resolution-x': v.optional(v.string()),
        'resolution-y': v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/area',
    sValidator(
      'json',
      v.object({
        coords: v.pipe(v.string(), v.description('Well Known Text Polygon definition')),
        z: v.optional(v.string()),
        datetime: v.optional(v.string()),
        'parameter-name': v.optional(v.array(v.string())),
        crs: v.optional(v.string()),
        'resolution-x': v.optional(v.string()),
        'resolution-y': v.optional(v.string()),
        f: v.optional(v.string()),
        limit: v.optional(v.number()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/cube',
    sValidator(
      'query',
      v.object({
        bbox: v.pipe(
          v.unknown(),
          v.metadata({
            oneOf: [
              { items: { type: 'number' }, type: 'array', minItems: 4, maxItems: 4 },
              { items: { type: 'number' }, type: 'array', minItems: 6, maxItems: 6 },
            ],
          }),
          v.union([
            v.pipe(
              v.unknown(),
              v.metadata({ items: { type: 'number' }, type: 'array', minItems: 4, maxItems: 4 }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
              v.length(4),
            ),
            v.pipe(
              v.unknown(),
              v.metadata({ items: { type: 'number' }, type: 'array', minItems: 6, maxItems: 6 }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
              v.length(6),
            ),
          ]),
        ),
        z: v.optional(v.string()),
        'resolution-z': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/cube',
    sValidator(
      'json',
      v.object({
        bbox: v.string(),
        z: v.optional(v.string()),
        datetime: v.optional(v.string()),
        'parameter-name': v.optional(v.array(v.string())),
        crs: v.optional(v.string()),
        f: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/collections/:collectionId/trajectory', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections/:collectionId/trajectory',
    sValidator(
      'json',
      v.object({
        coords: v.pipe(v.string(), v.description('Well Known Text LineString definition')),
        z: v.optional(v.string()),
        datetime: v.optional(v.string()),
        'parameter-name': v.optional(v.array(v.string())),
        crs: v.optional(v.string()),
        f: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/corridor',
    sValidator(
      'query',
      v.object({
        coords: v.string(),
        'corridor-width': v.string(),
        'width-units': v.string(),
        'corridor-height': v.string(),
        'height-units': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/corridor',
    sValidator(
      'json',
      v.object({
        coords: v.pipe(v.string(), v.description('Well Known Text LineString definition')),
        z: v.optional(v.string()),
        datetime: v.optional(v.string()),
        'parameter-name': v.optional(v.array(v.string())),
        'corridor-width': v.string(),
        'width-units': v.string(),
        'corridor-height': v.string(),
        'height-units': v.string(),
        'resolution-x': v.optional(v.string()),
        'resolution-y': v.optional(v.string()),
        crs: v.optional(v.string()),
        f: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/collections/:collectionId/items', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections/:collectionId/items',
    sValidator('json', v.object({ bbox: v.string(), datetime: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/items/:itemId',
    sValidator('param', v.object({ itemId: v.string() })),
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
    sValidator('param', v.object({ instanceId: v.string() })),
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
      v.partial(v.object({ bbox: v.string(), datetime: v.string(), limit: v.number() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/locations/:locationId',
    sValidator('param', v.object({ locationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/locations/:locationId',
    sValidator(
      'json',
      v.partial(
        v.object({
          datetime: v.string(),
          'parameter-name': v.array(v.string()),
          crs: v.string(),
          f: v.string(),
          limit: v.number(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/collections/:collectionId/instances/:instanceId/locations', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/locations', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances/:instanceId/locations/:locationId', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/locations/:locationId', (c) => { throw new Error('Not implemented') })
