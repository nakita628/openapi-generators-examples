import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          role: UsageAttributionTypeRoleEnumSchema,
          search_term: v.pipe(v.string(), v.metadata({ examples: ['team'] })),
        }),
      ),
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
    sValidator('param', v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['team'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/usage_attribution_types/:code',
    sValidator('param', v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['team'] })) })),
    sValidator('json', UsageAttributionTypeUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/usage_attribution_types/:code',
    sValidator('param', v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['team'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
