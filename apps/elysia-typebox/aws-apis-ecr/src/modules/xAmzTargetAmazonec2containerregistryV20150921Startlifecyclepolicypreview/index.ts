import { Elysia } from 'elysia'
import {
  InvalidParameterExceptionSchema,
  LifecyclePolicyNotFoundExceptionSchema,
  LifecyclePolicyPreviewInProgressExceptionSchema,
  LifecyclePolicyPreviewStatusSchema,
  LifecyclePolicyTextSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
  StartLifecyclePolicyPreviewRequestSchema,
  StartLifecyclePolicyPreviewResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921StartlifecyclepolicypreviewModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Startlifecyclepolicypreview = new Elysia()
  .model({
    InvalidParameterException: InvalidParameterExceptionSchema,
    LifecyclePolicyNotFoundException: LifecyclePolicyNotFoundExceptionSchema,
    LifecyclePolicyPreviewInProgressException: LifecyclePolicyPreviewInProgressExceptionSchema,
    LifecyclePolicyPreviewStatus: LifecyclePolicyPreviewStatusSchema,
    LifecyclePolicyText: LifecyclePolicyTextSchema,
    RegistryId: RegistryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    StartLifecyclePolicyPreviewRequest: StartLifecyclePolicyPreviewRequestSchema,
    StartLifecyclePolicyPreviewResponse: StartLifecyclePolicyPreviewResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921StartlifecyclepolicypreviewModel.StartLifecyclePolicyPreviewHeaders,
      body: 'StartLifecyclePolicyPreviewRequest',
      response: {
        200: 'StartLifecyclePolicyPreviewResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'RepositoryNotFoundException',
        483: 'LifecyclePolicyNotFoundException',
        484: 'LifecyclePolicyPreviewInProgressException',
      },
      detail: {
        tags: [],
        description:
          'Starts a preview of a lifecycle policy for the specified repository. This allows you to see the results before associating the lifecycle policy with the repository.',
        operationId: 'StartLifecyclePolicyPreview',
      },
    },
  )
