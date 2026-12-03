import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetGroupsResultSchema } from '../components'

const t = initTRPC.create()

export const GroupsRouter = t.router({
  postGroups: t.procedure
    .input(type({ 'NextToken?': 'string' }))
    .output(GetGroupsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
