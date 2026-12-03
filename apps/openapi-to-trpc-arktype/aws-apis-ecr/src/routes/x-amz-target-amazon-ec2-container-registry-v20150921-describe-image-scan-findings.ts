import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeImageScanFindingsResponseSchema,
  ImageIdentifierSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageScanFindingsRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageScanFindings: t.procedure
      .input(
        type({
          'maxResults?': 'string',
          'nextToken?': 'string',
          'registryId?': type(RegistryIdSchema).and(
            type('unknown').describe(
              'The Amazon Web Services account ID associated with the registry that contains the repository in which to describe the image scan findings for. If you do not specify a registry, the default registry is assumed.',
            ),
          ),
          repositoryName: type(RepositoryNameSchema).and(
            type('unknown').describe(
              'The repository for the image for which to describe the scan findings.',
            ),
          ),
          imageId: ImageIdentifierSchema,
        }),
      )
      .output(DescribeImageScanFindingsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
