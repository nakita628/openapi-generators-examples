import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BasketSchema } from '../components'

const t = initTRPC.create()

export const basketInfoJsonRouter = t.router({
  getBasketInfoJson: t.procedure
    .input(
      type({
        id: 'string',
        'store_id?': 'string',
        'params?': 'string',
        'exclude?': 'string',
        'response_fields?': 'string',
      }),
    )
    .output(
      type({
        'result?': BasketSchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
