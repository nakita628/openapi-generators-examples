import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserCipherUseEntitySchema } from '../components'

const t = initTRPC.create()

export const userCipherUsesRouter = t.router({
  getUserCipherUses: t.procedure
    .input(
      type({
        'user_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(UserCipherUseEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
