import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CustomerAddSchema } from '../components'

const t = initTRPC.create()

export const customerAddJsonRouter = t.router({
  postCustomerAddJson: t.procedure
    .input(CustomerAddSchema)
    .output(
      type({
        'result?': type({ 'customer_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
