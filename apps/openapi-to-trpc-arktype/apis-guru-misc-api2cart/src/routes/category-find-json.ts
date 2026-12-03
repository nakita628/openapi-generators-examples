import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const categoryFindJsonRouter = t.router({
  getCategoryFindJson: t.procedure
    .input(
      type({
        find_value: 'string',
        'find_where?': 'string',
        'find_params?': 'string',
        'store_id?': 'string',
        'lang_id?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({
          'category?': type(
            type({ 'description?': 'string', 'id?': 'string', 'name?': 'string' }),
          ).array(),
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
