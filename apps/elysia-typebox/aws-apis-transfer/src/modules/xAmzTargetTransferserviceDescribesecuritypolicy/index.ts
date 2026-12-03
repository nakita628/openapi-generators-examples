import { Elysia } from 'elysia'
import {
  DescribeSecurityPolicyRequestSchema,
  DescribeSecurityPolicyResponseSchema,
  DescribedSecurityPolicySchema,
  FipsSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SecurityPolicyNameSchema,
  SecurityPolicyOptionSchema,
  SecurityPolicyOptionsSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceDescribesecuritypolicyModel } from './model'

export const xAmzTargetTransferserviceDescribesecuritypolicy = new Elysia()
  .model({
    DescribeSecurityPolicyRequest: DescribeSecurityPolicyRequestSchema,
    DescribeSecurityPolicyResponse: DescribeSecurityPolicyResponseSchema,
    DescribedSecurityPolicy: DescribedSecurityPolicySchema,
    Fips: FipsSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecurityPolicyName: SecurityPolicyNameSchema,
    SecurityPolicyOption: SecurityPolicyOptionSchema,
    SecurityPolicyOptions: SecurityPolicyOptionsSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=TransferService.DescribeSecurityPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceDescribesecuritypolicyModel.DescribeSecurityPolicyHeaders,
    body: 'DescribeSecurityPolicyRequest',
    response: {
      200: 'DescribeSecurityPolicyResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Describes the security policy that is attached to your file transfer protocol-enabled server. The response contains a description of the security policy\'s properties. For more information about security policies, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/security-policies.html">Working with security policies</a>.',
      operationId: 'DescribeSecurityPolicy',
    },
  })
