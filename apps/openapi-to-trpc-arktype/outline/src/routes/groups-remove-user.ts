import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GroupSchema } from '../components'

const t = initTRPC.create()

export const groupsRemoveUserRouter = t.router({
  postGroupsRemoveUser: t.procedure
    .input(
      type({
        id: type('string.uuid').describe('Identifier for the group'),
        userId: type('string.uuid').describe('Identifier for the user to remove from the group'),
      }),
    )
    .output(type({ 'data?': type({ 'groups?': type(GroupSchema).array() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
