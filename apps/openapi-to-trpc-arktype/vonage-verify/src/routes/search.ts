import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiKeySchema,
  ApiSecretSchema,
  SearchErrorResponseSchema,
  SearchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchFormat: t.procedure
    .input(
      type({
        format: "'json' | 'xml'",
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        request_id: 'string',
        'request_ids?': type('string[]').and(type('unknown[] <= 10')),
      }),
    )
    .output(type(SearchResponseSchema).or(SearchErrorResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
