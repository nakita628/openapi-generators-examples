import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const attributeUpdateJsonRouter = t.router({
  postAttributeUpdateJson: t.procedure
    .input(type({ id: 'string', name: 'string', 'store_id?': 'string', 'lang_id?': 'string' }))
    .output(
      type({
        'result?': type({ 'updated?': 'boolean' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
