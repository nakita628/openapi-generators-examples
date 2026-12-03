import { Elysia } from 'elysia'
import {
  ComprehendModelArnSchema,
  DescribeResourcePolicyRequestSchema,
  DescribeResourcePolicyResponseSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  PolicySchema,
  PolicyRevisionIdSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127DescriberesourcepolicyModel } from './model'

export const xAmzTargetComprehend20171127Describeresourcepolicy = new Elysia()
  .model({
    ComprehendModelArn: ComprehendModelArnSchema,
    DescribeResourcePolicyRequest: DescribeResourcePolicyRequestSchema,
    DescribeResourcePolicyResponse: DescribeResourcePolicyResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Policy: PolicySchema,
    PolicyRevisionId: PolicyRevisionIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.DescribeResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127DescriberesourcepolicyModel.DescribeResourcePolicyHeaders,
    body: 'DescribeResourcePolicyRequest',
    response: {
      200: 'DescribeResourcePolicyResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Gets the details of a resource-based policy that is attached to a custom model, including the JSON body of the policy.',
      operationId: 'DescribeResourcePolicy',
    },
  })
