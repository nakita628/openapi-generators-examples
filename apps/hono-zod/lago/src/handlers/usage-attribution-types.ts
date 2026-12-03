import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        role: UsageAttributionTypeRoleEnumSchema.exactOptional(),
        search_term: z
          .string()
          .meta({ examples: ['team'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/usage_attribution_types',
    sValidator('json', UsageAttributionTypeCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/usage_attribution_types/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['team'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/usage_attribution_types/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['team'] }) })),
    sValidator('json', UsageAttributionTypeUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/usage_attribution_types/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['team'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
