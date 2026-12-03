import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  ChefConfigurationSchema,
  ResourceNotFoundExceptionSchema,
  RootDeviceTypeSchema,
  SourceSchema,
  SourceTypeSchema,
  StackAttributesSchema,
  StackConfigurationManagerSchema,
  StringSchema,
  UpdateStackRequestSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218UpdatestackModel } from './model'

export const xAmzTargetOpsworks20130218Updatestack = new Elysia()
  .model({
    Boolean: BooleanSchema,
    ChefConfiguration: ChefConfigurationSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RootDeviceType: RootDeviceTypeSchema,
    Source: SourceSchema,
    SourceType: SourceTypeSchema,
    StackAttributes: StackAttributesSchema,
    StackConfigurationManager: StackConfigurationManagerSchema,
    String: StringSchema,
    UpdateStackRequest: UpdateStackRequestSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.UpdateStack', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218UpdatestackModel.UpdateStackHeaders,
    body: 'UpdateStackRequest',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Updates a specified stack.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'UpdateStack',
    },
  })
