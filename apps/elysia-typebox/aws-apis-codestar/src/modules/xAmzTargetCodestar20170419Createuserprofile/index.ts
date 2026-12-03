import { Elysia } from 'elysia'
import {
  CreateUserProfileRequestSchema,
  CreateUserProfileResultSchema,
  CreatedTimestampSchema,
  EmailSchema,
  LastModifiedTimestampSchema,
  SshPublicKeySchema,
  UserArnSchema,
  UserProfileAlreadyExistsExceptionSchema,
  UserProfileDisplayNameSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodestar20170419CreateuserprofileModel } from './model'

export const xAmzTargetCodestar20170419Createuserprofile = new Elysia()
  .model({
    CreateUserProfileRequest: CreateUserProfileRequestSchema,
    CreateUserProfileResult: CreateUserProfileResultSchema,
    CreatedTimestamp: CreatedTimestampSchema,
    Email: EmailSchema,
    LastModifiedTimestamp: LastModifiedTimestampSchema,
    SshPublicKey: SshPublicKeySchema,
    UserArn: UserArnSchema,
    UserProfileAlreadyExistsException: UserProfileAlreadyExistsExceptionSchema,
    UserProfileDisplayName: UserProfileDisplayNameSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeStar_20170419.CreateUserProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodestar20170419CreateuserprofileModel.CreateUserProfileHeaders,
    body: 'CreateUserProfileRequest',
    response: {
      200: 'CreateUserProfileResult',
      480: 'UserProfileAlreadyExistsException',
      481: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        "Creates a profile for a user that includes user preferences, such as the display name and email address assocciated with the user, in AWS CodeStar. The user profile is not project-specific. Information in the user profile is displayed wherever the user's information appears to other users in AWS CodeStar.",
      operationId: 'CreateUserProfile',
    },
  })
