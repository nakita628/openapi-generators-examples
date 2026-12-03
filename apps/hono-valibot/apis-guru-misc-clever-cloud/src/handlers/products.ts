import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productsHandler = new Hono()
  .get('/products/addonproviders', (c) => { throw new Error('Not implemented') })
  .get(
    '/products/addonproviders/:provider_id',
    sValidator('param', v.object({ provider_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/addonproviders/:provider_id/versions',
    sValidator('param', v.object({ provider_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/countries', (c) => { throw new Error('Not implemented') })
  .get('/products/countrycodes', (c) => { throw new Error('Not implemented') })
  .get(
    '/products/instances',
    sValidator('query', v.partial(v.object({ for: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/instances/:type-:version',
    sValidator('param', v.object({ type: v.string(), version: v.string() })),
    sValidator('query', v.partial(v.object({ for: v.string(), app: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/mfa_kinds', (c) => { throw new Error('Not implemented') })
  .get(
    '/products/packages',
    sValidator(
      'query',
      v.partial(v.object({ coupon: v.string(), orgaId: v.string(), currency: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/prices', (c) => { throw new Error('Not implemented') })
  .get('/products/zones', (c) => { throw new Error('Not implemented') })
