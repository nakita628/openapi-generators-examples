import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CartSchema } from '../components'

const t = initTRPC.create()

export const cartInfoJsonRouter = t.router({
  getCartInfoJson: t.procedure
    .input(
      type({
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
        'store_id?': 'string',
      }),
    )
    .output(
      type({
        'result?': CartSchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
