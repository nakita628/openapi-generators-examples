import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserList: t.procedure
    .input(type({ 'limit?': 'number.integer >= 0 & number.integer <= 500' }))
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
