import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const bridgeDeleteJsonRouter = t.router({
  postBridgeDeleteJson: t.procedure
    .output(
      type({
        'result?': type({ 'deleted?': 'boolean' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
