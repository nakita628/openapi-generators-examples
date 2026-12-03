import { Elysia } from 'elysia'
import {
  DescribeLimitSchema,
  DescribeResourcePoliciesRequestSchema,
  DescribeResourcePoliciesResponseSchema,
  InvalidParameterExceptionSchema,
  NextTokenSchema,
  PolicyDocumentSchema,
  PolicyNameSchema,
  ResourcePoliciesSchema,
  ResourcePolicySchema,
  ServiceUnavailableExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328DescriberesourcepoliciesModel } from './model'

export const xAmzTargetLogs20140328Describeresourcepolicies = new Elysia()
  .model({
    DescribeLimit: DescribeLimitSchema,
    DescribeResourcePoliciesRequest: DescribeResourcePoliciesRequestSchema,
    DescribeResourcePoliciesResponse: DescribeResourcePoliciesResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NextToken: NextTokenSchema,
    PolicyDocument: PolicyDocumentSchema,
    PolicyName: PolicyNameSchema,
    ResourcePolicies: ResourcePoliciesSchema,
    ResourcePolicy: ResourcePolicySchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.DescribeResourcePolicies', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328DescriberesourcepoliciesModel.DescribeResourcePoliciesHeaders,
    body: 'DescribeResourcePoliciesRequest',
    response: {
      200: 'DescribeResourcePoliciesResponse',
      480: 'InvalidParameterException',
      481: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Lists the resource policies in this account.',
      operationId: 'DescribeResourcePolicies',
    },
  })
