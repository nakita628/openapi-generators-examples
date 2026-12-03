import { Elysia } from 'elysia'
import {
  DisableApplicationLayerAutomaticResponseRequestSchema,
  DisableApplicationLayerAutomaticResponseResponseSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  OptimisticLockExceptionSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616DisableapplicationlayerautomaticresponseModel } from './model'

export const xAmzTargetAwsshield20160616Disableapplicationlayerautomaticresponse = new Elysia()
  .model({
    DisableApplicationLayerAutomaticResponseRequest:
      DisableApplicationLayerAutomaticResponseRequestSchema,
    DisableApplicationLayerAutomaticResponseResponse:
      DisableApplicationLayerAutomaticResponseResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OptimisticLockException: OptimisticLockExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsshield20160616DisableapplicationlayerautomaticresponseModel.DisableApplicationLayerAutomaticResponseHeaders,
      body: 'DisableApplicationLayerAutomaticResponseRequest',
      response: {
        200: 'DisableApplicationLayerAutomaticResponseResponse',
        480: 'InternalErrorException',
        481: 'InvalidParameterException',
        482: 'ResourceNotFoundException',
        483: 'OptimisticLockException',
        484: 'InvalidOperationException',
      },
      detail: {
        tags: [],
        description:
          'Disable the Shield Advanced automatic application layer DDoS mitigation feature for the protected resource. This stops Shield Advanced from creating, verifying, and applying WAF rules for attacks that it detects for the resource. ',
        operationId: 'DisableApplicationLayerAutomaticResponse',
      },
    },
  )
