import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const productFieldsJsonRouter = t.router({
  getProductFieldsJson: t.procedure
    .output(
      type({ 'result?': type({}), 'return_code?': 'number.integer', 'return_message?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
