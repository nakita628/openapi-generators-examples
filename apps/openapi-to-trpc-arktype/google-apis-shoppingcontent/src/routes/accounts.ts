import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountsAuthInfoResponseSchema,
  AccountsCustomBatchRequestEntrySchema,
  AccountsCustomBatchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsAuthinfo: t.procedure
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
      }),
    )
    .output(AccountsAuthInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsBatch: t.procedure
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
        'entries?': type(AccountsCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
      }),
    )
    .output(AccountsCustomBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
