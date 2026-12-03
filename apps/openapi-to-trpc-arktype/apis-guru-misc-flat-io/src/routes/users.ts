import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ScoreDetailsSchema, UserPublicSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersUser: t.procedure
    .input(type({ user: 'string' }))
    .output(UserPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserLikes: t.procedure
    .input(type({ user: 'string', 'ids?': 'boolean' }))
    .output(type(ScoreDetailsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserScores: t.procedure
    .input(type({ user: 'string', 'parent?': 'string' }))
    .output(type(ScoreDetailsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
