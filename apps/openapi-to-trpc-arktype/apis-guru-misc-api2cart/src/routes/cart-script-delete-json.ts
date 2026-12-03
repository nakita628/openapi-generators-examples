import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cartScriptDeleteJsonRouter = t.router({
  deleteCartScriptDeleteJson: t.procedure
    .input(type({ id: 'string', 'store_id?': 'string' }))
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
