import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetLifecyclePolicyPreviewResponseSchema,
  ImageIdentifierListSchema,
  LifecyclePolicyPreviewFilterSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyPreviewRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyPreview: t.procedure
      .input(
        type({
          'maxResults?': 'string',
          'nextToken?': 'string',
          'registryId?': type(RegistryIdSchema).and(
            type('unknown').describe(
              'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
            ),
          ),
          repositoryName: type(RepositoryNameSchema).and(
            type('unknown').describe('The name of the repository.'),
          ),
          'imageIds?': type(ImageIdentifierListSchema).and(
            type('unknown').describe('The list of imageIDs to be included.'),
          ),
          'filter?': type(LifecyclePolicyPreviewFilterSchema).and(
            type('unknown').describe(
              'An optional parameter that filters results based on image tag status and all tags, if tagged.',
            ),
          ),
        }),
      )
      .output(GetLifecyclePolicyPreviewResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
