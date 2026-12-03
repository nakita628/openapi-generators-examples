import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const customerGroupAddJsonRouter = t.router({
  postCustomerGroupAddJson: t.procedure
    .input(type({ name: 'string', 'store_id?': 'string', 'stores_ids?': 'string' }))
    .output(
      type({ 'result?': type({}), 'return_code?': 'number.integer', 'return_message?': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
