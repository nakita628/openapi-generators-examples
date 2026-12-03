import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  DescribeEcsClustersRequestSchema,
  DescribeEcsClustersResultSchema,
  EcsClusterSchema,
  EcsClustersSchema,
  IntegerSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  StringsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DescribeecsclustersModel } from './model'

export const xAmzTargetOpsworks20130218Describeecsclusters = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    DescribeEcsClustersRequest: DescribeEcsClustersRequestSchema,
    DescribeEcsClustersResult: DescribeEcsClustersResultSchema,
    EcsCluster: EcsClusterSchema,
    EcsClusters: EcsClustersSchema,
    Integer: IntegerSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Strings: StringsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.DescribeEcsClusters', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetOpsworks20130218DescribeecsclustersModel.DescribeEcsClustersQuery,
    headers: XAmzTargetOpsworks20130218DescribeecsclustersModel.DescribeEcsClustersHeaders,
    body: 'DescribeEcsClustersRequest',
    response: {
      200: 'DescribeEcsClustersResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes Amazon ECS clusters that are registered with a stack. If you specify only a stack ID, you can use the <code>MaxResults</code> and <code>NextToken</code> parameters to paginate the response. However, AWS OpsWorks Stacks currently supports only one cluster per layer, so the result set has a maximum of one element.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack or an attached policy that explicitly grants permission. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p> <p>This call accepts only one resource-identifying parameter.</p>',
      operationId: 'DescribeEcsClusters',
    },
  })
