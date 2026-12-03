import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RepositoryInfoSchema } from '../components'

const t = initTRPC.create()

export const RepositoriesRouter = t.router({
  getRepositories: t.procedure.output(type(RepositoryInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRepositories: t.procedure
    .input(
      type(type(RepositoryInfoSchema).array())
        .or('null')
        .describe('The list of package repositories.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
