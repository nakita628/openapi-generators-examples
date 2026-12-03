import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const attributeUnassignSetJsonRouter = t.router({
  postAttributeUnassignSetJson: t.procedure
    .input(type({ id: 'string', attribute_set_id: 'string' }))
    .output(
      type({
        'result?': type({ 'unassigned?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
