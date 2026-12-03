import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono()
  .get(
    '/v1/tax/countrycode',
    sValidator(
      'query',
      v.partial(
        v.object({
          domain: v.pipe(v.string(), v.metadata({ examples: ['api.taxrates.io'] })),
          country_code: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
          filter: v.pipe(v.string(), v.metadata({ examples: [''] })),
          zip: v.pipe(v.string(), v.metadata({ examples: ['71642'] })),
          'product_codes[]': v.pipe(v.string(), v.metadata({ examples: ['C010'] })),
          'province ': v.pipe(v.string(), v.metadata({ examples: [''] })),
          date: v.pipe(v.string(), v.metadata({ examples: ['2020-09-02'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tax/ip',
    sValidator(
      'query',
      v.partial(
        v.object({
          domain: v.pipe(v.string(), v.metadata({ examples: ['api.taxrates.io'] })),
          ip: v.pipe(v.string(), v.metadata({ examples: ['86.139.70.49'] })),
          filter: v.pipe(v.string(), v.metadata({ examples: [''] })),
          zip: v.pipe(v.string(), v.metadata({ examples: [''] })),
          product_code: v.pipe(v.string(), v.metadata({ examples: ['C010'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
