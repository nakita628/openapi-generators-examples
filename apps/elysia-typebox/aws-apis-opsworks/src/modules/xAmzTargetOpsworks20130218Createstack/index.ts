import { Elysia } from 'elysia'
import {
  BooleanSchema,
  ChefConfigurationSchema,
  CreateStackRequestSchema,
  CreateStackResultSchema,
  RootDeviceTypeSchema,
  SourceSchema,
  SourceTypeSchema,
  StackAttributesSchema,
  StackConfigurationManagerSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218CreatestackModel } from './model'

export const xAmzTargetOpsworks20130218Createstack = new Elysia()
  .model({
    Boolean: BooleanSchema,
    ChefConfiguration: ChefConfigurationSchema,
    CreateStackRequest: CreateStackRequestSchema,
    CreateStackResult: CreateStackResultSchema,
    RootDeviceType: RootDeviceTypeSchema,
    Source: SourceSchema,
    SourceType: SourceTypeSchema,
    StackAttributes: StackAttributesSchema,
    StackConfigurationManager: StackConfigurationManagerSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.CreateStack', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218CreatestackModel.CreateStackHeaders,
    body: 'CreateStackRequest',
    response: { 200: 'CreateStackResult', 480: 'ValidationException' },
    detail: {
      tags: [],
      description:
        '<p>Creates a new stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-edit.html">Create a New Stack</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'CreateStack',
    },
  })
