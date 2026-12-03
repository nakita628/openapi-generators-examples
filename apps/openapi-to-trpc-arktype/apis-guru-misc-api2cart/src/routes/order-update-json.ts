import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const orderUpdateJsonRouter = t.router({
  putOrderUpdateJson: t.procedure
    .input(
      type({
        order_id: 'string',
        'store_id?': 'string',
        'order_status?': 'string',
        'comment?': 'string',
        'admin_comment?': 'string',
        'admin_private_comment?': 'string',
        'date_modified?': 'string',
        'date_finished?': 'string',
        'financial_status?': 'string',
        'fulfillment_status?': 'string',
        'order_payment_method?': 'string',
        'send_notifications?': 'boolean',
      }),
    )
    .output(
      type({
        'result?': type({ 'updated_items?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
