import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListRepositorySyncDefinitionsOutputSchema,
  RepositoryNameSchema,
  RepositoryProviderSchema,
  SyncTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListRepositorySyncDefinitionsRouter = t.router({
  postXAmzTargetAwsProton20200720ListRepositorySyncDefinitions: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        repositoryName: type(RepositoryNameSchema).and(
          type('unknown').describe('The repository name.'),
        ),
        repositoryProvider: type(RepositoryProviderSchema).and(
          type('unknown').describe('The repository provider.'),
        ),
        syncType: type(SyncTypeSchema).and(
          type('unknown').describe(
            'The sync type. The only supported value is <code>TEMPLATE_SYNC</code>.',
          ),
        ),
      }),
    )
    .output(ListRepositorySyncDefinitionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
