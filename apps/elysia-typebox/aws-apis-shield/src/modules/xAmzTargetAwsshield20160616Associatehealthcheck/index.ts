import { Elysia } from 'elysia'
import {
  AssociateHealthCheckRequestSchema,
  AssociateHealthCheckResponseSchema,
  HealthCheckArnSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidResourceExceptionSchema,
  LimitsExceededExceptionSchema,
  OptimisticLockExceptionSchema,
  ProtectionIdSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616AssociatehealthcheckModel } from './model'

export const xAmzTargetAwsshield20160616Associatehealthcheck = new Elysia()
  .model({
    AssociateHealthCheckRequest: AssociateHealthCheckRequestSchema,
    AssociateHealthCheckResponse: AssociateHealthCheckResponseSchema,
    HealthCheckArn: HealthCheckArnSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidResourceException: InvalidResourceExceptionSchema,
    LimitsExceededException: LimitsExceededExceptionSchema,
    OptimisticLockException: OptimisticLockExceptionSchema,
    ProtectionId: ProtectionIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsshield20160616AssociatehealthcheckModel.AssociateHealthCheckHeaders,
    body: 'AssociateHealthCheckRequest',
    response: {
      200: 'AssociateHealthCheckResponse',
      480: 'InternalErrorException',
      481: 'LimitsExceededException',
      482: 'ResourceNotFoundException',
      483: 'InvalidParameterException',
      484: 'OptimisticLockException',
      485: 'InvalidResourceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds health-based detection to the Shield Advanced protection for a resource. Shield Advanced health-based detection uses the health of your Amazon Web Services resource to improve responsiveness and accuracy in attack detection and response. </p> <p>You define the health check in Route 53 and then associate it with your Shield Advanced protection. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html#ddos-advanced-health-check-option">Shield Advanced Health-Based Detection</a> in the <i>WAF Developer Guide</i>. </p>',
      operationId: 'AssociateHealthCheck',
    },
  })
