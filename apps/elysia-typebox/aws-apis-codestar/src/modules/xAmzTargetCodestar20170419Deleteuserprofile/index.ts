import { Elysia } from 'elysia'
import {
  DeleteUserProfileRequestSchema,
  DeleteUserProfileResultSchema,
  UserArnSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodestar20170419DeleteuserprofileModel } from './model'

export const xAmzTargetCodestar20170419Deleteuserprofile = new Elysia()
  .model({
    DeleteUserProfileRequest: DeleteUserProfileRequestSchema,
    DeleteUserProfileResult: DeleteUserProfileResultSchema,
    UserArn: UserArnSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeStar_20170419.DeleteUserProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodestar20170419DeleteuserprofileModel.DeleteUserProfileHeaders,
    body: 'DeleteUserProfileRequest',
    response: { 200: 'DeleteUserProfileResult', 480: 'ValidationException' },
    detail: {
      tags: [],
      description:
        'Deletes a user profile in AWS CodeStar, including all personal preference data associated with that profile, such as display name and email address. It does not delete the history of that user, for example the history of commits made by that user.',
      operationId: 'DeleteUserProfile',
    },
  })
