import { Elysia } from 'elysia'
import {
  DeleteLifecyclePolicyRequestSchema,
  DeleteLifecyclePolicyResponseSchema,
  EvaluationTimestampSchema,
  InvalidParameterExceptionSchema,
  LifecyclePolicyNotFoundExceptionSchema,
  LifecyclePolicyTextSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921DeletelifecyclepolicyModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Deletelifecyclepolicy = new Elysia()
  .model({
    DeleteLifecyclePolicyRequest: DeleteLifecyclePolicyRequestSchema,
    DeleteLifecyclePolicyResponse: DeleteLifecyclePolicyResponseSchema,
    EvaluationTimestamp: EvaluationTimestampSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LifecyclePolicyNotFoundException: LifecyclePolicyNotFoundExceptionSchema,
    LifecyclePolicyText: LifecyclePolicyTextSchema,
    RegistryId: RegistryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteLifecyclePolicy',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921DeletelifecyclepolicyModel.DeleteLifecyclePolicyHeaders,
      body: 'DeleteLifecyclePolicyRequest',
      response: {
        200: 'DeleteLifecyclePolicyResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'RepositoryNotFoundException',
        483: 'LifecyclePolicyNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Deletes the lifecycle policy associated with the specified repository.',
        operationId: 'DeleteLifecyclePolicy',
      },
    },
  )
