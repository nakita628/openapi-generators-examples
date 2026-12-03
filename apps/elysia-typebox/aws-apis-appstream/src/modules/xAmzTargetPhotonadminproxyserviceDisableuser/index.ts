import { Elysia } from 'elysia'
import {
  AuthenticationTypeSchema,
  DisableUserRequestSchema,
  DisableUserResultSchema,
  ResourceNotFoundExceptionSchema,
  UsernameSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDisableuserModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDisableuser = new Elysia()
  .model({
    AuthenticationType: AuthenticationTypeSchema,
    DisableUserRequest: DisableUserRequestSchema,
    DisableUserResult: DisableUserResultSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Username: UsernameSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.DisableUser', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceDisableuserModel.DisableUserHeaders,
    body: 'DisableUserRequest',
    response: { 200: 'DisableUserResult', 480: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        "Disables the specified user in the user pool. Users can't sign in to AppStream 2.0 until they are re-enabled. This action does not delete the user. ",
      operationId: 'DisableUser',
    },
  })
