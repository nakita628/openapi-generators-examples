import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListGitHubAccountTokenNamesInputSchema,
  ListGitHubAccountTokenNamesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ListGitHubAccountTokenNamesRouter = t.router({
  postXAmzTargetCodeDeploy20141006ListGitHubAccountTokenNames: t.procedure
    .input(ListGitHubAccountTokenNamesInputSchema)
    .output(ListGitHubAccountTokenNamesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
