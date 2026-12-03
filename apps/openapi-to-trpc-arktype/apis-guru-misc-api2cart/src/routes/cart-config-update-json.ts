import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CartConfigUpdateSchema } from '../components'

const t = initTRPC.create()

export const cartConfigUpdateJsonRouter = t.router({
  putCartConfigUpdateJson: t.procedure
    .input(CartConfigUpdateSchema)
    .output(
      type({ 'result?': type({}), 'return_code?': 'number.integer', 'return_message?': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
