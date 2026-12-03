import { Elysia } from 'elysia'
import {
  BooleanSchema,
  CreateUserProfileRequestSchema,
  CreateUserProfileResultSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218CreateuserprofileModel } from './model'

export const xAmzTargetOpsworks20130218Createuserprofile = new Elysia()
  .model({
    Boolean: BooleanSchema,
    CreateUserProfileRequest: CreateUserProfileRequestSchema,
    CreateUserProfileResult: CreateUserProfileResultSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.CreateUserProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218CreateuserprofileModel.CreateUserProfileHeaders,
    body: 'CreateUserProfileRequest',
    response: { 200: 'CreateUserProfileResult', 480: 'ValidationException' },
    detail: {
      tags: [],
      description:
        '<p>Creates a new user profile.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'CreateUserProfile',
    },
  })
