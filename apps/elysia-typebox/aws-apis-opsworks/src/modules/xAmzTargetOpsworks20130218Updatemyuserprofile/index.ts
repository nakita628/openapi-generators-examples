import { Elysia, t } from 'elysia'
import {
  StringSchema,
  UpdateMyUserProfileRequestSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218UpdatemyuserprofileModel } from './model'

export const xAmzTargetOpsworks20130218Updatemyuserprofile = new Elysia()
  .model({
    String: StringSchema,
    UpdateMyUserProfileRequest: UpdateMyUserProfileRequestSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.UpdateMyUserProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218UpdatemyuserprofileModel.UpdateMyUserProfileHeaders,
    body: 'UpdateMyUserProfileRequest',
    response: { 200: t.Void(), 480: 'ValidationException' },
    detail: {
      tags: [],
      description:
        '<p>Updates a user\'s SSH public key.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have self-management enabled or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'UpdateMyUserProfile',
    },
  })
