import { Elysia } from 'elysia'
import {
  BooleanSchema,
  ChefConfigurationSchema,
  CloneStackRequestSchema,
  CloneStackResultSchema,
  ResourceNotFoundExceptionSchema,
  RootDeviceTypeSchema,
  SourceSchema,
  SourceTypeSchema,
  StackAttributesSchema,
  StackConfigurationManagerSchema,
  StringSchema,
  StringsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218ClonestackModel } from './model'

export const xAmzTargetOpsworks20130218Clonestack = new Elysia()
  .model({
    Boolean: BooleanSchema,
    ChefConfiguration: ChefConfigurationSchema,
    CloneStackRequest: CloneStackRequestSchema,
    CloneStackResult: CloneStackResultSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RootDeviceType: RootDeviceTypeSchema,
    Source: SourceSchema,
    SourceType: SourceTypeSchema,
    StackAttributes: StackAttributesSchema,
    StackConfigurationManager: StackConfigurationManagerSchema,
    String: StringSchema,
    Strings: StringsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.CloneStack', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218ClonestackModel.CloneStackHeaders,
    body: 'CloneStackRequest',
    response: {
      200: 'CloneStackResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a clone of a specified stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-cloning.html">Clone a Stack</a>. By default, all parameters are set to the values used by the parent stack.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'CloneStack',
    },
  })
