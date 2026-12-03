import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cartListJsonRouter = t.router({
  getCartListJson: t.procedure
    .output(
      type({
        'result?': type({
          'supported_carts?': type(
            type({
              'cart_id?': 'string',
              'cart_name?': 'string',
              'cart_versions?': 'string',
              'params?': 'string[]',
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
