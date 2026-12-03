import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cartMethodsJsonRouter = t.router({
  getCartMethodsJson: t.procedure
    .output(
      type({
        'result?': type({ 'method?': 'string[]' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
