import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cartValidateJsonRouter = t.router({
  getCartValidateJson: t.procedure
    .input(type({ 'validate_version?': 'boolean' }))
    .output(
      type({
        'result?': type({ 'status?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
