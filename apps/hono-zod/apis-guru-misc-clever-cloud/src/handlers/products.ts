import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productsHandler = new Hono()
  .get('/products/addonproviders', (c) => { throw new Error('Not implemented') })
  .get(
    '/products/addonproviders/:provider_id',
    sValidator('param', z.object({ provider_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/addonproviders/:provider_id/versions',
    sValidator('param', z.object({ provider_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/countries', (c) => { throw new Error('Not implemented') })
  .get('/products/countrycodes', (c) => { throw new Error('Not implemented') })
  .get(
    '/products/instances',
    sValidator('query', z.object({ for: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/instances/:type-:version',
    sValidator('param', z.object({ type: z.string(), version: z.string() })),
    sValidator(
      'query',
      z.object({ for: z.string().exactOptional(), app: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/mfa_kinds', (c) => { throw new Error('Not implemented') })
  .get(
    '/products/packages',
    sValidator(
      'query',
      z.object({
        coupon: z.string().exactOptional(),
        orgaId: z.string().exactOptional(),
        currency: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/prices', (c) => { throw new Error('Not implemented') })
  .get('/products/zones', (c) => { throw new Error('Not implemented') })
