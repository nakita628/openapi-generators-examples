import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productsHandler = new Hono()
  .get(
    '/products',
    sValidator(
      'query',
      type({
        'location?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'office?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^[A-Z]{4}$/)).array(),
        ),
        'wmoid?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^[A-Z]{4}\d{2}$/)).array(),
        ),
        'type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^\w{3}$/)).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/locations', (c) => { throw new Error('Not implemented') })
  .get('/products/types', (c) => { throw new Error('Not implemented') })
  .get('/products/:productId', sValidator('param', type({ productId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/products/types/:typeId', sValidator('param', type({ typeId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/products/types/:typeId/locations',
    sValidator('param', type({ typeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/locations/:locationId/types',
    sValidator('param', type({ locationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/types/:typeId/locations/:locationId',
    sValidator('param', type({ typeId: 'string', locationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/types/:typeId/locations/:locationId/latest',
    sValidator('param', type({ typeId: 'string', locationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
