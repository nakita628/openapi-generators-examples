import { Elysia } from 'elysia'
import {
  AuthenticationTypeSchema,
  DeleteUserRequestSchema,
  DeleteUserResultSchema,
  ResourceNotFoundExceptionSchema,
  UsernameSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDeleteuserModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDeleteuser = new Elysia()
  .model({
    AuthenticationType: AuthenticationTypeSchema,
    DeleteUserRequest: DeleteUserRequestSchema,
    DeleteUserResult: DeleteUserResultSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Username: UsernameSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.DeleteUser', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceDeleteuserModel.DeleteUserHeaders,
    body: 'DeleteUserRequest',
    response: { 200: 'DeleteUserResult', 480: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description: 'Deletes a user from the user pool.',
      operationId: 'DeleteUser',
    },
  })
