import { initTRPC, TRPCError } from '@trpc/server'
import { UserGroupListSchema } from '../components'

const t = initTRPC.create()

export const userGroupsRouter = t.router({
  getUserGroups: t.procedure.output(UserGroupListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
