import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GitHubAuthProviderListResponseSchema,
  GitHubAuthProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const githubAuthProvidersRouter = t.router({
  getGithubAuthProvidersId: t.procedure
    .input(type({ id: 'string' }))
    .output(GitHubAuthProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGithubAuthProviders: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'page_cursor?': 'string',
        'name?': 'string',
      }),
    )
    .output(GitHubAuthProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
