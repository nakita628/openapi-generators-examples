import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  UsageAttributionTypeRoleEnumSchema,
  UsageAttributionTypeCreateInputSchema,
  UsageAttributionTypeUpdateInputSchema,
} from '../components'

export const usageAttributionTypesHandler = new Hono()
  .get(
    '/usage_attribution_types',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        role: Type.Optional(UsageAttributionTypeRoleEnumSchema),
        search_term: Type.Optional(Type.String({ examples: ['team'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/usage_attribution_types',
    tbValidator('json', UsageAttributionTypeCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/usage_attribution_types/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['team'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/usage_attribution_types/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['team'] }) })),
    tbValidator('json', UsageAttributionTypeUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/usage_attribution_types/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['team'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
