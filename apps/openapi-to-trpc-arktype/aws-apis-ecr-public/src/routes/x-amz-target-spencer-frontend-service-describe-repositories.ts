import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeRepositoriesResponseSchema,
  RegistryIdSchema,
  RepositoryNameListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceDescribeRepositoriesRouter = t.router({
  postXAmzTargetSpencerFrontendServiceDescribeRepositories: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'registryId?': type(RegistryIdSchema).and(
          type('unknown').describe(
            "The Amazon Web Services account ID that's associated with the registry that contains the repositories to be described. If you do not specify a registry, the default public registry is assumed.",
          ),
        ),
        'repositoryNames?': type(RepositoryNameListSchema).and(
          type('unknown').describe(
            'A list of repositories to describe. If this parameter is omitted, then all repositories in a registry are described.',
          ),
        ),
      }),
    )
    .output(DescribeRepositoriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
