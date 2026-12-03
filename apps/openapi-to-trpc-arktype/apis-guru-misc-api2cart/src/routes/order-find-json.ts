import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OrderSchema } from '../components'

const t = initTRPC.create()

export const orderFindJsonRouter = t.router({
  getOrderFindJson: t.procedure
    .input(
      type({
        'customer_id?': 'string',
        'customer_email?': 'string',
        'order_status?': 'string',
        'start?': 'number.integer',
        'count?': 'number.integer',
        'params?': 'string',
        'exclude?': 'string',
        'created_to?': 'string',
        'created_from?': 'string',
        'modified_to?': 'string',
        'modified_from?': 'string',
        'financial_status?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({ 'order?': type(OrderSchema).array() }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
