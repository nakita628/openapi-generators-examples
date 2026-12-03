import { Elysia } from 'elysia'
import {
  CommandSchema,
  CommandsSchema,
  DateTimeSchema,
  DescribeCommandsRequestSchema,
  DescribeCommandsResultSchema,
  IntegerSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  StringsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DescribecommandsModel } from './model'

export const xAmzTargetOpsworks20130218Describecommands = new Elysia()
  .model({
    Command: CommandSchema,
    Commands: CommandsSchema,
    DateTime: DateTimeSchema,
    DescribeCommandsRequest: DescribeCommandsRequestSchema,
    DescribeCommandsResult: DescribeCommandsResultSchema,
    Integer: IntegerSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Strings: StringsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.DescribeCommands', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218DescribecommandsModel.DescribeCommandsHeaders,
    body: 'DescribeCommandsRequest',
    response: {
      200: 'DescribeCommandsResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes the results of specified commands.</p> <note> <p>This call accepts only one resource-identifying parameter.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'DescribeCommands',
    },
  })
