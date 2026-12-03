import { Elysia } from 'elysia'
import {
  InvalidParameterExceptionSchema,
  LifecyclePolicyTextSchema,
  PutLifecyclePolicyRequestSchema,
  PutLifecyclePolicyResponseSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921PutlifecyclepolicyModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Putlifecyclepolicy = new Elysia()
  .model({
    InvalidParameterException: InvalidParameterExceptionSchema,
    LifecyclePolicyText: LifecyclePolicyTextSchema,
    PutLifecyclePolicyRequest: PutLifecyclePolicyRequestSchema,
    PutLifecyclePolicyResponse: PutLifecyclePolicyResponseSchema,
    RegistryId: RegistryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutLifecyclePolicy',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921PutlifecyclepolicyModel.PutLifecyclePolicyHeaders,
      body: 'PutLifecyclePolicyRequest',
      response: {
        200: 'PutLifecyclePolicyResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'RepositoryNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Creates or updates the lifecycle policy for the specified repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/LifecyclePolicies.html">Lifecycle policy template</a>.',
        operationId: 'PutLifecyclePolicy',
      },
    },
  )
