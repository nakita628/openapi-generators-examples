import { Elysia } from 'elysia'
import {
  EvaluationTimestampSchema,
  GetLifecyclePolicyRequestSchema,
  GetLifecyclePolicyResponseSchema,
  InvalidParameterExceptionSchema,
  LifecyclePolicyNotFoundExceptionSchema,
  LifecyclePolicyTextSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921GetlifecyclepolicyModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Getlifecyclepolicy = new Elysia()
  .model({
    EvaluationTimestamp: EvaluationTimestampSchema,
    GetLifecyclePolicyRequest: GetLifecyclePolicyRequestSchema,
    GetLifecyclePolicyResponse: GetLifecyclePolicyResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LifecyclePolicyNotFoundException: LifecyclePolicyNotFoundExceptionSchema,
    LifecyclePolicyText: LifecyclePolicyTextSchema,
    RegistryId: RegistryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921GetlifecyclepolicyModel.GetLifecyclePolicyHeaders,
      body: 'GetLifecyclePolicyRequest',
      response: {
        200: 'GetLifecyclePolicyResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'RepositoryNotFoundException',
        483: 'LifecyclePolicyNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Retrieves the lifecycle policy for the specified repository.',
        operationId: 'GetLifecyclePolicy',
      },
    },
  )
