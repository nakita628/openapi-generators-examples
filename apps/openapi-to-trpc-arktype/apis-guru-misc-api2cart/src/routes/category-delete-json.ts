import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const categoryDeleteJsonRouter = t.router({
  deleteCategoryDeleteJson: t.procedure
    .input(type({ id: 'string' }))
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
