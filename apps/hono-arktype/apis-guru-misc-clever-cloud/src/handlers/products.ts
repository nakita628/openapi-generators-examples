import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productsHandler = new Hono()
  .get('/products/addonproviders', (c) => { throw new Error('Not implemented') })
  .get(
    '/products/addonproviders/:provider_id',
    sValidator('param', type({ provider_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/addonproviders/:provider_id/versions',
    sValidator('param', type({ provider_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/countries', (c) => { throw new Error('Not implemented') })
  .get('/products/countrycodes', (c) => { throw new Error('Not implemented') })
  .get('/products/instances', sValidator('query', type({ 'for?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/products/instances/:type-:version',
    sValidator('param', type({ type: 'string', version: 'string' })),
    sValidator('query', type({ 'for?': 'string', 'app?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/mfa_kinds', (c) => { throw new Error('Not implemented') })
  .get(
    '/products/packages',
    sValidator('query', type({ 'coupon?': 'string', 'orgaId?': 'string', 'currency?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/prices', (c) => { throw new Error('Not implemented') })
  .get('/products/zones', (c) => { throw new Error('Not implemented') })
