import { initTRPC, TRPCError } from '@trpc/server'
import { GroupSchema } from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroupsCurrent: t.procedure.output(GroupSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
