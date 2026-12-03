import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BatchGetAmpUrlsResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1AmpUrlsBatchGet: t.procedure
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
        'lookupStrategy?': type("'FETCH_LIVE_DOC' | 'IN_INDEX_DOC'").describe(
          'The lookup_strategy being requested.',
        ),
        'urls?': type('string[]').describe(
          'List of URLs to look up for the paired AMP URLs. The URLs are case-sensitive. Up to 50 URLs per lookup (see [Usage Limits](/amp/cache/reference/limits)).',
        ),
      }),
    )
    .output(BatchGetAmpUrlsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
