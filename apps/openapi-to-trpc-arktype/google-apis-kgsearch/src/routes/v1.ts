import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1EntitiesSearch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'ids?': 'string[]',
        'indent?': 'boolean',
        'languages?': 'string[]',
        'limit?': 'number.integer',
        'prefix?': 'boolean',
        'query?': 'string',
        'types?': 'string[]',
      }),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
