import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GroupSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const groupsInfoRouter = t.router({
  postGroupsInfo: t.procedure
    .input(type({ id: type('string.uuid').describe('Unique identifier for the group.') }))
    .output(type({ 'data?': GroupSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
