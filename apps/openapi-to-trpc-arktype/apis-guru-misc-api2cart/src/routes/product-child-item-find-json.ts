import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const productChildItemFindJsonRouter = t.router({
  getProductChildItemFindJson: t.procedure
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
        'result?': type({ 'children?': 'unknown' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
