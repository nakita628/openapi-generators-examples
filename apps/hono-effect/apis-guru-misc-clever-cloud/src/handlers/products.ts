import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const productsHandler = new Hono()
  .get('/products/addonproviders', (c) => { throw new Error('Not implemented') })
  .get(
    '/products/addonproviders/:provider_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ provider_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/addonproviders/:provider_id/versions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ provider_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/countries', (c) => { throw new Error('Not implemented') })
  .get('/products/countrycodes', (c) => { throw new Error('Not implemented') })
  .get(
    '/products/instances',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ for: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/instances/:type-:version',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, version: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          for: Schema.optionalKey(Schema.String),
          app: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/mfa_kinds', (c) => { throw new Error('Not implemented') })
  .get(
    '/products/packages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coupon: Schema.optionalKey(Schema.String),
          orgaId: Schema.optionalKey(Schema.String),
          currency: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/products/prices', (c) => { throw new Error('Not implemented') })
  .get('/products/zones', (c) => { throw new Error('Not implemented') })
