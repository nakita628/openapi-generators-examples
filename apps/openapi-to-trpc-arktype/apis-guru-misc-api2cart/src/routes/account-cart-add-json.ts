import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountCartAddSchema } from '../components'

const t = initTRPC.create()

export const accountCartAddJsonRouter = t.router({
  postAccountCartAddJson: t.procedure
    .input(AccountCartAddSchema)
    .output(
      type({
        'result?': type({ 'store_key?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
