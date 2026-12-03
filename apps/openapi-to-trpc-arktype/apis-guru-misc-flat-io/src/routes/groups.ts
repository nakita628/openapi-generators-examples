import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GroupDetailsSchema, ScoreDetailsSchema, UserPublicSchema } from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroupsGroup: t.procedure
    .input(type({ group: 'string' }))
    .output(GroupDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupScores: t.procedure
    .input(type({ group: 'string', 'parent?': 'string' }))
    .output(type(ScoreDetailsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupUsers: t.procedure
    .input(type({ group: 'string', 'source?': "'googleClassroom' | 'microsoftGraph' | 'clever'" }))
    .output(type(UserPublicSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
