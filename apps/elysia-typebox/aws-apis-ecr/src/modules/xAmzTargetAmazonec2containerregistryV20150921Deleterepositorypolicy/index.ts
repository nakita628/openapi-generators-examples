import { Elysia } from 'elysia'
import {
  DeleteRepositoryPolicyRequestSchema,
  DeleteRepositoryPolicyResponseSchema,
  InvalidParameterExceptionSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  RepositoryPolicyNotFoundExceptionSchema,
  RepositoryPolicyTextSchema,
  ServerExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921DeleterepositorypolicyModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Deleterepositorypolicy = new Elysia()
  .model({
    DeleteRepositoryPolicyRequest: DeleteRepositoryPolicyRequestSchema,
    DeleteRepositoryPolicyResponse: DeleteRepositoryPolicyResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    RegistryId: RegistryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    RepositoryPolicyNotFoundException: RepositoryPolicyNotFoundExceptionSchema,
    RepositoryPolicyText: RepositoryPolicyTextSchema,
    ServerException: ServerExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryPolicy',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921DeleterepositorypolicyModel.DeleteRepositoryPolicyHeaders,
      body: 'DeleteRepositoryPolicyRequest',
      response: {
        200: 'DeleteRepositoryPolicyResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'RepositoryNotFoundException',
        483: 'RepositoryPolicyNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Deletes the repository policy associated with the specified repository.',
        operationId: 'DeleteRepositoryPolicy',
      },
    },
  )
