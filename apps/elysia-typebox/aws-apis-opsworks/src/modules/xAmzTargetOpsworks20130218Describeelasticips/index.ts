import { Elysia } from 'elysia'
import {
  DescribeElasticIpsRequestSchema,
  DescribeElasticIpsResultSchema,
  ElasticIpSchema,
  ElasticIpsSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  StringsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DescribeelasticipsModel } from './model'

export const xAmzTargetOpsworks20130218Describeelasticips = new Elysia()
  .model({
    DescribeElasticIpsRequest: DescribeElasticIpsRequestSchema,
    DescribeElasticIpsResult: DescribeElasticIpsResultSchema,
    ElasticIp: ElasticIpSchema,
    ElasticIps: ElasticIpsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Strings: StringsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.DescribeElasticIps', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218DescribeelasticipsModel.DescribeElasticIpsHeaders,
    body: 'DescribeElasticIpsRequest',
    response: {
      200: 'DescribeElasticIpsResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP addresses</a>.</p> <note> <p>This call accepts only one resource-identifying parameter.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'DescribeElasticIps',
    },
  })
