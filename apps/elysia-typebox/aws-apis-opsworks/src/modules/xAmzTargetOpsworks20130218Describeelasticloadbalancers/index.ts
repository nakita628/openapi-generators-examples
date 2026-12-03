import { Elysia } from 'elysia'
import {
  DescribeElasticLoadBalancersRequestSchema,
  DescribeElasticLoadBalancersResultSchema,
  ElasticLoadBalancerSchema,
  ElasticLoadBalancersSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  StringsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DescribeelasticloadbalancersModel } from './model'

export const xAmzTargetOpsworks20130218Describeelasticloadbalancers = new Elysia()
  .model({
    DescribeElasticLoadBalancersRequest: DescribeElasticLoadBalancersRequestSchema,
    DescribeElasticLoadBalancersResult: DescribeElasticLoadBalancersResultSchema,
    ElasticLoadBalancer: ElasticLoadBalancerSchema,
    ElasticLoadBalancers: ElasticLoadBalancersSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Strings: StringsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=OpsWorks_20130218.DescribeElasticLoadBalancers',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetOpsworks20130218DescribeelasticloadbalancersModel.DescribeElasticLoadBalancersHeaders,
      body: 'DescribeElasticLoadBalancersRequest',
      response: {
        200: 'DescribeElasticLoadBalancersResult',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          '<p>Describes a stack\'s Elastic Load Balancing instances.</p> <note> <p>This call accepts only one resource-identifying parameter.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
        operationId: 'DescribeElasticLoadBalancers',
      },
    },
  )
