import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const attributeTypeListJsonRouter = t.router({
  getAttributeTypeListJson: t.procedure
    .output(
      type({
        'result?': type({ 'attribute_type?': 'string[]' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
