import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserRecordSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure.output(type(UserRecordSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
