import { Elysia } from 'elysia'
import {
  DescribeResourcePolicyRequestSchema,
  DescribeResourcePolicyResponseSchema,
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  PolicyStringSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetNetworkfirewall20201112DescriberesourcepolicyModel } from './model'

export const xAmzTargetNetworkfirewall20201112Describeresourcepolicy = new Elysia()
  .model({
    DescribeResourcePolicyRequest: DescribeResourcePolicyRequestSchema,
    DescribeResourcePolicyResponse: DescribeResourcePolicyResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    PolicyString: PolicyStringSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetNetworkfirewall20201112DescriberesourcepolicyModel.DescribeResourcePolicyHeaders,
      body: 'DescribeResourcePolicyRequest',
      response: {
        200: 'DescribeResourcePolicyResponse',
        480: 'InvalidRequestException',
        481: 'InternalServerError',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
      },
      detail: {
        tags: [],
        description:
          'Retrieves a resource policy that you created in a <a>PutResourcePolicy</a> request. ',
        operationId: 'DescribeResourcePolicy',
      },
    },
  )
