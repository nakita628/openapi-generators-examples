import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productsHandler = new Hono()
  .get(
    '/products',
    sValidator(
      'query',
      z.object({
        location: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        office: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^[A-Z]{4}$/)),
          )
          .exactOptional(),
        wmoid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^[A-Z]{4}\d{2}$/)),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^\w{3}$/)),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/locations', (c) => { throw new Error('Not implemented') })
  .get('/products/types', (c) => { throw new Error('Not implemented') })
  .get('/products/:productId', sValidator('param', z.object({ productId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/products/types/:typeId', sValidator('param', z.object({ typeId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/products/types/:typeId/locations',
    sValidator('param', z.object({ typeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/locations/:locationId/types',
    sValidator('param', z.object({ locationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/types/:typeId/locations/:locationId',
    sValidator('param', z.object({ typeId: z.string(), locationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/types/:typeId/locations/:locationId/latest',
    sValidator('param', z.object({ typeId: z.string(), locationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
