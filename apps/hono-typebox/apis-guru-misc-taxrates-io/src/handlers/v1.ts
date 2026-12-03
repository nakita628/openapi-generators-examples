import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v1Handler = new Hono()
  .get(
    '/v1/tax/countrycode',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.Optional(Type.String({ examples: ['api.taxrates.io'] })),
        country_code: Type.Optional(Type.String({ examples: ['US'] })),
        filter: Type.Optional(Type.String({ examples: [''] })),
        zip: Type.Optional(Type.String({ examples: ['71642'] })),
        'product_codes[]': Type.Optional(Type.String({ examples: ['C010'] })),
        'province ': Type.Optional(Type.String({ examples: [''] })),
        date: Type.Optional(Type.String({ examples: ['2020-09-02'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tax/ip',
    tbValidator(
      'query',
      Type.Object({
        domain: Type.Optional(Type.String({ examples: ['api.taxrates.io'] })),
        ip: Type.Optional(Type.String({ examples: ['86.139.70.49'] })),
        filter: Type.Optional(Type.String({ examples: [''] })),
        zip: Type.Optional(Type.String({ examples: [''] })),
        product_code: Type.Optional(Type.String({ examples: ['C010'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
