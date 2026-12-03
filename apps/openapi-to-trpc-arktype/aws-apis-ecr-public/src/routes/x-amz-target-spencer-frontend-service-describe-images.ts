import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeImagesResponseSchema,
  ImageIdentifierListSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceDescribeImagesRouter = t.router({
  postXAmzTargetSpencerFrontendServiceDescribeImages: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'registryId?': type(RegistryIdSchema).and(
          type('unknown').describe(
            "The Amazon Web Services account ID that's associated with the public registry that contains the repository where images are described. If you do not specify a registry, the default public registry is assumed.",
          ),
        ),
        repositoryName: type(RepositoryNameSchema).and(
          type('unknown').describe('The repository that contains the images to describe.'),
        ),
        'imageIds?': type(ImageIdentifierListSchema).and(
          type('unknown').describe('The list of image IDs for the requested repository.'),
        ),
      }),
    )
    .output(DescribeImagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
