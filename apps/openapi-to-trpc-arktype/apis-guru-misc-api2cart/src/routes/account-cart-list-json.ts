import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const accountCartListJsonRouter = t.router({
  getAccountCartListJson: t.procedure
    .input(
      type({
        'params?': 'string',
        'exclude?': 'string',
        'request_from_date?': 'string',
        'request_to_date?': 'string',
        'store_url?': 'string',
        'store_key?': 'string',
      }),
    )
    .output(
      type({
        'result?': type({
          'carts?': type(
            type({
              'cart_id?': 'string',
              'id?': 'string',
              'store_key?': 'string',
              'total_calls?': 'string',
              'url?': 'string',
            }),
          ).array(),
          'carts_count?': 'number.integer',
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
