import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UsersSchema } from '../components'

const t = initTRPC.create()

export const UsersRouter = t.router({
  getUsers: t.procedure
    .input(type({ 'where?': 'string', 'order?': 'string' }))
    .output(UsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserID: t.procedure
    .input(type({ UserID: 'string.uuid' }))
    .output(UsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
