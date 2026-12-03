import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeImagesFilterSchema,
  DescribeImagesResponseSchema,
  ImageIdentifierListSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImagesRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImages: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'registryId?': type(RegistryIdSchema).and(
          type('unknown').describe(
            'The Amazon Web Services account ID associated with the registry that contains the repository in which to describe images. If you do not specify a registry, the default registry is assumed.',
          ),
        ),
        repositoryName: type(RepositoryNameSchema).and(
          type('unknown').describe('The repository that contains the images to describe.'),
        ),
        'imageIds?': type(ImageIdentifierListSchema).and(
          type('unknown').describe('The list of image IDs for the requested repository.'),
        ),
        'filter?': type(DescribeImagesFilterSchema).and(
          type('unknown').describe(
            'The filter key and value with which to filter your <code>DescribeImages</code> results.',
          ),
        ),
      }),
    )
    .output(DescribeImagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
