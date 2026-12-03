import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ProductsCustomBatchRequestEntrySchema,
  ProductsCustomBatchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  postProductsBatch: t.procedure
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
        'entries?': type(ProductsCustomBatchRequestEntrySchema)
          .array()
          .describe('The request entries to be processed in the batch.'),
      }),
    )
    .output(ProductsCustomBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
