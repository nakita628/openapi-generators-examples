import { Elysia } from 'elysia'
import {
  BooleanSchema,
  ChefConfigurationSchema,
  DateTimeSchema,
  DescribeStacksRequestSchema,
  DescribeStacksResultSchema,
  ResourceNotFoundExceptionSchema,
  RootDeviceTypeSchema,
  SourceSchema,
  SourceTypeSchema,
  StackSchema,
  StackAttributesSchema,
  StackConfigurationManagerSchema,
  StacksSchema,
  StringSchema,
  StringsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DescribestacksModel } from './model'

export const xAmzTargetOpsworks20130218Describestacks = new Elysia()
  .model({
    Boolean: BooleanSchema,
    ChefConfiguration: ChefConfigurationSchema,
    DateTime: DateTimeSchema,
    DescribeStacksRequest: DescribeStacksRequestSchema,
    DescribeStacksResult: DescribeStacksResultSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RootDeviceType: RootDeviceTypeSchema,
    Source: SourceSchema,
    SourceType: SourceTypeSchema,
    Stack: StackSchema,
    StackAttributes: StackAttributesSchema,
    StackConfigurationManager: StackConfigurationManagerSchema,
    Stacks: StacksSchema,
    String: StringSchema,
    Strings: StringsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.DescribeStacks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218DescribestacksModel.DescribeStacksHeaders,
    body: 'DescribeStacksRequest',
    response: {
      200: 'DescribeStacksResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Requests a description of one or more stacks.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'DescribeStacks',
    },
  })
