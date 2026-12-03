import { Elysia } from 'elysia'
import {
  DescribeStackSummaryRequestSchema,
  DescribeStackSummaryResultSchema,
  InstancesCountSchema,
  IntegerSchema,
  ResourceNotFoundExceptionSchema,
  StackSummarySchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DescribestacksummaryModel } from './model'

export const xAmzTargetOpsworks20130218Describestacksummary = new Elysia()
  .model({
    DescribeStackSummaryRequest: DescribeStackSummaryRequestSchema,
    DescribeStackSummaryResult: DescribeStackSummaryResultSchema,
    InstancesCount: InstancesCountSchema,
    Integer: IntegerSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StackSummary: StackSummarySchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.DescribeStackSummary', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218DescribestacksummaryModel.DescribeStackSummaryHeaders,
    body: 'DescribeStackSummaryRequest',
    response: {
      200: 'DescribeStackSummaryResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes the number of layers and apps in a specified stack, and the number of instances in each state, such as <code>running_setup</code> or <code>online</code>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'DescribeStackSummary',
    },
  })
