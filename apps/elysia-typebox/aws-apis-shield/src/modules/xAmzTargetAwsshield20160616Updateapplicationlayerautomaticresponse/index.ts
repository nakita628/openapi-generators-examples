import { Elysia } from 'elysia'
import {
  BlockActionSchema,
  CountActionSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  OptimisticLockExceptionSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  ResponseActionSchema,
  UpdateApplicationLayerAutomaticResponseRequestSchema,
  UpdateApplicationLayerAutomaticResponseResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616UpdateapplicationlayerautomaticresponseModel } from './model'

export const xAmzTargetAwsshield20160616Updateapplicationlayerautomaticresponse = new Elysia()
  .model({
    BlockAction: BlockActionSchema,
    CountAction: CountActionSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OptimisticLockException: OptimisticLockExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResponseAction: ResponseActionSchema,
    UpdateApplicationLayerAutomaticResponseRequest:
      UpdateApplicationLayerAutomaticResponseRequestSchema,
    UpdateApplicationLayerAutomaticResponseResponse:
      UpdateApplicationLayerAutomaticResponseResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsshield20160616UpdateapplicationlayerautomaticresponseModel.UpdateApplicationLayerAutomaticResponseHeaders,
      body: 'UpdateApplicationLayerAutomaticResponseRequest',
      response: {
        200: 'UpdateApplicationLayerAutomaticResponseResponse',
        480: 'InternalErrorException',
        481: 'ResourceNotFoundException',
        482: 'InvalidParameterException',
        483: 'OptimisticLockException',
        484: 'InvalidOperationException',
      },
      detail: {
        tags: [],
        description:
          'Updates an existing Shield Advanced automatic application layer DDoS mitigation configuration for the specified resource.',
        operationId: 'UpdateApplicationLayerAutomaticResponse',
      },
    },
  )
