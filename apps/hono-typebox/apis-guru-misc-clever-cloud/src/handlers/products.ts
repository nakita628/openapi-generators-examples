import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const productsHandler = new Hono()
  .get('/products/addonproviders', (c) => { throw new Error('Not implemented') })
  .get(
    '/products/addonproviders/:provider_id',
    tbValidator('param', Type.Object({ provider_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/addonproviders/:provider_id/versions',
    tbValidator('param', Type.Object({ provider_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/countries', (c) => { throw new Error('Not implemented') })
  .get('/products/countrycodes', (c) => { throw new Error('Not implemented') })
  .get(
    '/products/instances',
    tbValidator('query', Type.Object({ for: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/instances/:type-:version',
    tbValidator('param', Type.Object({ type: Type.String(), version: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ for: Type.Optional(Type.String()), app: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/mfa_kinds', (c) => { throw new Error('Not implemented') })
  .get(
    '/products/packages',
    tbValidator(
      'query',
      Type.Object({
        coupon: Type.Optional(Type.String()),
        orgaId: Type.Optional(Type.String()),
        currency: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/prices', (c) => { throw new Error('Not implemented') })
  .get('/products/zones', (c) => { throw new Error('Not implemented') })
