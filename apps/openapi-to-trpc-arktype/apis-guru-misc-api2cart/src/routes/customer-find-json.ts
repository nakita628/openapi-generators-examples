import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const customerFindJsonRouter = t.router({
  getCustomerFindJson: t.procedure
    .input(
      type({
        find_value: 'string',
        'find_where?': 'string',
        'find_params?': 'string',
        'store_id?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({
          'email?': 'string',
          'first_name?': 'string',
          'id?': 'string',
          'last_name?': 'string',
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
