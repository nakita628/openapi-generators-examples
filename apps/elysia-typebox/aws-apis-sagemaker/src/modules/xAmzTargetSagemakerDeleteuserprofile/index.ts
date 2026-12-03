import { Elysia, t } from 'elysia'
import {
  DeleteUserProfileRequestSchema,
  DomainIdSchema,
  ResourceInUseSchema,
  ResourceNotFoundSchema,
  UserProfileNameSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeleteuserprofileModel } from './model'

export const xAmzTargetSagemakerDeleteuserprofile = new Elysia()
  .model({
    DeleteUserProfileRequest: DeleteUserProfileRequestSchema,
    DomainId: DomainIdSchema,
    ResourceInUse: ResourceInUseSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    UserProfileName: UserProfileNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteUserProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeleteuserprofileModel.DeleteUserProfileHeaders,
    body: 'DeleteUserProfileRequest',
    response: { 200: t.Void(), 480: 'ResourceInUse', 481: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        'Deletes a user profile. When a user profile is deleted, the user loses access to their EFS volume, including data, notebooks, and other artifacts.',
      operationId: 'DeleteUserProfile',
    },
  })
