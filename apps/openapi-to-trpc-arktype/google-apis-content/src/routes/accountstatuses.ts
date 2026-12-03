import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountstatusesCustomBatchRequestEntrySchema,
  AccountstatusesCustomBatchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accountstatusesRouter = t.router({
  postAccountstatusesBatch: t.procedure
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
        'entries?': type(AccountstatusesCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
      }),
    )
    .output(AccountstatusesCustomBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
