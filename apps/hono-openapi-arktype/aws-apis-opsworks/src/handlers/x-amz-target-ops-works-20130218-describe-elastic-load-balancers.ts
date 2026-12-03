import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeElasticLoadBalancersResultSchema,
  DescribeElasticLoadBalancersRequestSchema,
} from '../components'

export const xAmzTargetOpsWorks20130218DescribeElasticLoadBalancersHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeElasticLoadBalancers',
  describeRoute({
    operationId: 'DescribeElasticLoadBalancers',
    description:
      '<p>Describes a stack\'s Elastic Load Balancing instances.</p> <note> <p>This call accepts only one resource-identifying parameter.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeElasticLoadBalancersResultSchema) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorks_20130218.DescribeElasticLoadBalancers'",
    }),
  ),
  validator('json', DescribeElasticLoadBalancersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
