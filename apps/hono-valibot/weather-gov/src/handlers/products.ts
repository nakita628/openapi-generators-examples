import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productsHandler = new Hono()
  .get(
    '/products',
    sValidator(
      'query',
      v.partial(
        v.object({
          location: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          office: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^[A-Z]{4}$/))),
          ),
          wmoid: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^[A-Z]{4}\d{2}$/))),
          ),
          type: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^\w{3}$/))),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/locations', (c) => { throw new Error('Not implemented') })
  .get('/products/types', (c) => { throw new Error('Not implemented') })
  .get('/products/:productId', sValidator('param', v.object({ productId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/products/types/:typeId', sValidator('param', v.object({ typeId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/products/types/:typeId/locations',
    sValidator('param', v.object({ typeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/locations/:locationId/types',
    sValidator('param', v.object({ locationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/types/:typeId/locations/:locationId',
    sValidator('param', v.object({ typeId: v.string(), locationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/types/:typeId/locations/:locationId/latest',
    sValidator('param', v.object({ typeId: v.string(), locationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
