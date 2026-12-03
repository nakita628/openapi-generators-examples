import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CustomerSchema, RecordedPurchaseSchema } from '../components'

const t = initTRPC.create()

export const recordedPurchasesRouter = t.router({
  getRecordedPurchasesRecordedPurchaseId: t.procedure
    .input(type({ 'recorded-purchase-id': 'string' }))
    .output(
      type({
        recorded_purchase: RecordedPurchaseSchema.describe(
          'Resource object representing Recorded purchase\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecordedPurchases: t.procedure
    .output(
      type({
        recorded_purchase: RecordedPurchaseSchema.describe(
          'The `recorded_purchase` job object returned when the request is accepted synchronously. Includes `status` and linked resources when the async job completes. Synchronous API errors (for example, invalid `app_id` or a malformed request) occur before this object is returned.\n',
        ),
        customer: CustomerSchema.describe('Resource object representing customer\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
