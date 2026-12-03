import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  UpdateUserProfileRequestSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218UpdateuserprofileModel } from './model'

export const xAmzTargetOpsworks20130218Updateuserprofile = new Elysia()
  .model({
    Boolean: BooleanSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    UpdateUserProfileRequest: UpdateUserProfileRequestSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.UpdateUserProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218UpdateuserprofileModel.UpdateUserProfileHeaders,
    body: 'UpdateUserProfileRequest',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Updates a specified user profile.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'UpdateUserProfile',
    },
  })
