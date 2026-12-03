import { Elysia } from 'elysia'
import {
  CreatedTimestampSchema,
  EmailSchema,
  LastModifiedTimestampSchema,
  SshPublicKeySchema,
  UpdateUserProfileRequestSchema,
  UpdateUserProfileResultSchema,
  UserArnSchema,
  UserProfileDisplayNameSchema,
  UserProfileNotFoundExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodestar20170419UpdateuserprofileModel } from './model'

export const xAmzTargetCodestar20170419Updateuserprofile = new Elysia()
  .model({
    CreatedTimestamp: CreatedTimestampSchema,
    Email: EmailSchema,
    LastModifiedTimestamp: LastModifiedTimestampSchema,
    SshPublicKey: SshPublicKeySchema,
    UpdateUserProfileRequest: UpdateUserProfileRequestSchema,
    UpdateUserProfileResult: UpdateUserProfileResultSchema,
    UserArn: UserArnSchema,
    UserProfileDisplayName: UserProfileDisplayNameSchema,
    UserProfileNotFoundException: UserProfileNotFoundExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeStar_20170419.UpdateUserProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodestar20170419UpdateuserprofileModel.UpdateUserProfileHeaders,
    body: 'UpdateUserProfileRequest',
    response: {
      200: 'UpdateUserProfileResult',
      480: 'UserProfileNotFoundException',
      481: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        "Updates a user's profile in AWS CodeStar. The user profile is not project-specific. Information in the user profile is displayed wherever the user's information appears to other users in AWS CodeStar. ",
      operationId: 'UpdateUserProfile',
    },
  })
