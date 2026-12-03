import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListImagesFilterSchema,
  ListImagesResponseSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921ListImagesRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921ListImages: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'registryId?': type(RegistryIdSchema).and(
          type('unknown').describe(
            'The Amazon Web Services account ID associated with the registry that contains the repository in which to list images. If you do not specify a registry, the default registry is assumed.',
          ),
        ),
        repositoryName: type(RepositoryNameSchema).and(
          type('unknown').describe('The repository with image IDs to be listed.'),
        ),
        'filter?': type(ListImagesFilterSchema).and(
          type('unknown').describe(
            'The filter key and value with which to filter your <code>ListImages</code> results.',
          ),
        ),
      }),
    )
    .output(ListImagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
