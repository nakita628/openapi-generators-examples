import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  ResourceNotFoundExceptionSchema,
  SetPermissionRequestSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218SetpermissionModel } from './model'

export const xAmzTargetOpsworks20130218Setpermission = new Elysia()
  .model({
    Boolean: BooleanSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SetPermissionRequest: SetPermissionRequestSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.SetPermission', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218SetpermissionModel.SetPermissionHeaders,
    body: 'SetPermissionRequest',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Specifies a user\'s permissions. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingsecurity.html">Security and Permissions</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'SetPermission',
    },
  })
