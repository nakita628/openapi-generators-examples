import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DisputeSummaryResponseSchema } from '../components'

const t = initTRPC.create()

export const paymentDisputeSummaryRouter = t.router({
  getPaymentDisputeSummary: t.procedure
    .input(
      type({
        'order_id?': 'string',
        'buyer_username?': 'string',
        'open_date_from?': 'string',
        'open_date_to?': 'string',
        'payment_dispute_status?': 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    )
    .output(DisputeSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
