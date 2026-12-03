import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PullrequestSchema, RepositorySchema, UserSchema } from '../components'

const t = initTRPC.create()

export const _20Router = t.router({
  get20UsersUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20RepositoriesUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(type(RepositorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20RepositoriesUsernameSlug: t.procedure
    .input(type({ username: 'string', slug: 'string' }))
    .output(RepositorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20RepositoriesUsernameSlugPullrequests: t.procedure
    .input(type({ username: 'string', slug: 'string', 'state?': "'open' | 'merged' | 'declined'" }))
    .output(type(PullrequestSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20RepositoriesUsernameSlugPullrequestsPid: t.procedure
    .input(type({ username: 'string', slug: 'string', pid: 'string' }))
    .output(PullrequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20RepositoriesUsernameSlugPullrequestsPidMerge: t.procedure
    .input(type({ username: 'string', slug: 'string', pid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
