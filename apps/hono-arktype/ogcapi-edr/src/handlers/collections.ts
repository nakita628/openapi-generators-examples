import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    sValidator(
      'query',
      type({
        'bbox?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ).and(type('unknown[] == 4')),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ).and(type('unknown[] == 6')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'datetime?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId',
    sValidator('param', type({ collectionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/position',
    sValidator('query', type({ coords: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/position',
    sValidator(
      'json',
      type({
        coords: type('string').describe('Well Known Text Point definition'),
        'z?': 'string',
        'datetime?': 'string',
        'parameter-name?': 'string[]',
        'crs?': 'string',
        'f?': 'string',
        'limit?': 'number',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/radius',
    sValidator(
      'query',
      type({
        coords: 'string',
        within: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'within-units': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/radius',
    sValidator(
      'json',
      type({
        coords: type('string').describe('Well Known Text Point definition'),
        within: 'number',
        'within-units': 'string',
        'z?': 'string',
        'datetime?': 'string',
        'parameter-name?': 'string[]',
        'crs?': 'string',
        'f?': 'string',
        'limit?': 'number',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/area',
    sValidator(
      'query',
      type({
        coords: 'string',
        'z?': 'string',
        'parameter-name?': 'string',
        'crs?': 'string',
        'resolution-x?': 'string',
        'resolution-y?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/area',
    sValidator(
      'json',
      type({
        coords: type('string').describe('Well Known Text Polygon definition'),
        'z?': 'string',
        'datetime?': 'string',
        'parameter-name?': 'string[]',
        'crs?': 'string',
        'resolution-x?': 'string',
        'resolution-y?': 'string',
        'f?': 'string',
        'limit?': 'number',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/cube',
    sValidator(
      'query',
      type({
        bbox: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ).and(type('unknown[] == 4')),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ).and(type('unknown[] == 6')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'z?': 'string',
        'resolution-z?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/cube',
    sValidator(
      'json',
      type({
        bbox: 'string',
        'z?': 'string',
        'datetime?': 'string',
        'parameter-name?': 'string[]',
        'crs?': 'string',
        'f?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/collections/:collectionId/trajectory', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections/:collectionId/trajectory',
    sValidator(
      'json',
      type({
        coords: type('string').describe('Well Known Text LineString definition'),
        'z?': 'string',
        'datetime?': 'string',
        'parameter-name?': 'string[]',
        'crs?': 'string',
        'f?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/corridor',
    sValidator(
      'query',
      type({
        coords: 'string',
        'corridor-width': 'string',
        'width-units': 'string',
        'corridor-height': 'string',
        'height-units': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/corridor',
    sValidator(
      'json',
      type({
        coords: type('string').describe('Well Known Text LineString definition'),
        'z?': 'string',
        'datetime?': 'string',
        'parameter-name?': 'string[]',
        'corridor-width': 'string',
        'width-units': 'string',
        'corridor-height': 'string',
        'height-units': 'string',
        'resolution-x?': 'string',
        'resolution-y?': 'string',
        'crs?': 'string',
        'f?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/collections/:collectionId/items', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections/:collectionId/items',
    sValidator('json', type({ bbox: 'string', 'datetime?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/items/:itemId',
    sValidator('param', type({ itemId: 'string' })),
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
    sValidator('param', type({ instanceId: 'string' })),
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
    sValidator('json', type({ 'bbox?': 'string', 'datetime?': 'string', 'limit?': 'number' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/locations/:locationId',
    sValidator('param', type({ locationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/locations/:locationId',
    sValidator(
      'json',
      type({
        'datetime?': 'string',
        'parameter-name?': 'string[]',
        'crs?': 'string',
        'f?': 'string',
        'limit?': 'number',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/collections/:collectionId/instances/:instanceId/locations', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/locations', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances/:instanceId/locations/:locationId', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/locations/:locationId', (c) => { throw new Error('Not implemented') })
