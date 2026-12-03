import { Elysia } from 'elysia'
import {
  DisassociateHealthCheckRequestSchema,
  DisassociateHealthCheckResponseSchema,
  HealthCheckArnSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidResourceExceptionSchema,
  OptimisticLockExceptionSchema,
  ProtectionIdSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616DisassociatehealthcheckModel } from './model'

export const xAmzTargetAwsshield20160616Disassociatehealthcheck = new Elysia()
  .model({
    DisassociateHealthCheckRequest: DisassociateHealthCheckRequestSchema,
    DisassociateHealthCheckResponse: DisassociateHealthCheckResponseSchema,
    HealthCheckArn: HealthCheckArnSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidResourceException: InvalidResourceExceptionSchema,
    OptimisticLockException: OptimisticLockExceptionSchema,
    ProtectionId: ProtectionIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsshield20160616DisassociatehealthcheckModel.DisassociateHealthCheckHeaders,
    body: 'DisassociateHealthCheckRequest',
    response: {
      200: 'DisassociateHealthCheckResponse',
      480: 'InternalErrorException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'OptimisticLockException',
      484: 'InvalidResourceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Removes health-based detection from the Shield Advanced protection for a resource. Shield Advanced health-based detection uses the health of your Amazon Web Services resource to improve responsiveness and accuracy in attack detection and response. </p> <p>You define the health check in Route 53 and then associate or disassociate it with your Shield Advanced protection. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html#ddos-advanced-health-check-option">Shield Advanced Health-Based Detection</a> in the <i>WAF Developer Guide</i>. </p>',
      operationId: 'DisassociateHealthCheck',
    },
  })
