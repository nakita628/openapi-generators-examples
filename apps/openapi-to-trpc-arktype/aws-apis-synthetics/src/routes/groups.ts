import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  postGroups: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
