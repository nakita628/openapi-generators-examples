import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const productFindJsonRouter = t.router({
  getProductFindJson: t.procedure
    .input(
      type({
        find_value: 'string',
        'find_where?': 'string',
        'find_params?': 'string',
        'find_what?': 'string',
        'lang_id?': 'string',
        'store_id?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({
          'product?': type(
            type({
              'description?': 'string',
              'id?': 'string',
              'name?': 'string',
              'price?': 'number',
            }),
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
