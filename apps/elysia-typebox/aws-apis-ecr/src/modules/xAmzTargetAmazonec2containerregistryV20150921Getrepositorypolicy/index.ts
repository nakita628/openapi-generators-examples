import { Elysia } from 'elysia'
import {
  GetRepositoryPolicyRequestSchema,
  GetRepositoryPolicyResponseSchema,
  InvalidParameterExceptionSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  RepositoryPolicyNotFoundExceptionSchema,
  RepositoryPolicyTextSchema,
  ServerExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921GetrepositorypolicyModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Getrepositorypolicy = new Elysia()
  .model({
    GetRepositoryPolicyRequest: GetRepositoryPolicyRequestSchema,
    GetRepositoryPolicyResponse: GetRepositoryPolicyResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    RegistryId: RegistryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    RepositoryPolicyNotFoundException: RepositoryPolicyNotFoundExceptionSchema,
    RepositoryPolicyText: RepositoryPolicyTextSchema,
    ServerException: ServerExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRepositoryPolicy',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921GetrepositorypolicyModel.GetRepositoryPolicyHeaders,
      body: 'GetRepositoryPolicyRequest',
      response: {
        200: 'GetRepositoryPolicyResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'RepositoryNotFoundException',
        483: 'RepositoryPolicyNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Retrieves the repository policy for the specified repository.',
        operationId: 'GetRepositoryPolicy',
      },
    },
  )
