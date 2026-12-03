import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BulkSendJobGetResponseSchema, BulkSendJobListResponseSchema } from '../components'

const t = initTRPC.create()

export const bulkSendJobRouter = t.router({
  getBulkSendJobBulkSendJobId: t.procedure
    .input(
      type({
        bulk_send_job_id: 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
      }),
    )
    .output(BulkSendJobGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkSendJobList: t.procedure
    .input(type({ 'page?': 'number.integer', 'page_size?': 'number.integer' }))
    .output(BulkSendJobListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
