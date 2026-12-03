import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const categoryUnassignJsonRouter = t.router({
  postCategoryUnassignJson: t.procedure
    .input(type({ category_id: 'string', product_id: 'string', 'store_id?': 'string' }))
    .output(
      type({ 'result?': type({}), 'return_code?': 'number.integer', 'return_message?': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
