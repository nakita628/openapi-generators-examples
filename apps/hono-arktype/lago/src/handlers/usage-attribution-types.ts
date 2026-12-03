import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  UsageAttributionTypeRoleEnumSchema,
  UsageAttributionTypeCreateInputSchema,
  UsageAttributionTypeUpdateInputSchema,
} from '../components'

export const usageAttributionTypesHandler = new Hono()
  .get(
    '/usage_attribution_types',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'role?': UsageAttributionTypeRoleEnumSchema,
        'search_term?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/usage_attribution_types',
    sValidator('json', UsageAttributionTypeCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/usage_attribution_types/:code', sValidator('param', type({ code: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/usage_attribution_types/:code',
    sValidator('param', type({ code: 'string' })),
    sValidator('json', UsageAttributionTypeUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/usage_attribution_types/:code',
    sValidator('param', type({ code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
