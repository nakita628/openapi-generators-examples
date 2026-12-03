import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ShippingsettingsCustomBatchRequestEntrySchema,
  ShippingsettingsCustomBatchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const shippingsettingsRouter = t.router({
  postShippingsettingsBatch: t.procedure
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
        'dryRun?': 'boolean',
        'entries?': type(ShippingsettingsCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
      }),
    )
    .output(ShippingsettingsCustomBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
