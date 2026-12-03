import { Elysia } from 'elysia'
import {
  AuthenticationTypeSchema,
  EnableUserRequestSchema,
  EnableUserResultSchema,
  InvalidAccountStatusExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UsernameSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceEnableuserModel } from './model'

export const xAmzTargetPhotonadminproxyserviceEnableuser = new Elysia()
  .model({
    AuthenticationType: AuthenticationTypeSchema,
    EnableUserRequest: EnableUserRequestSchema,
    EnableUserResult: EnableUserResultSchema,
    InvalidAccountStatusException: InvalidAccountStatusExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Username: UsernameSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.EnableUser', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceEnableuserModel.EnableUserHeaders,
    body: 'EnableUserRequest',
    response: {
      200: 'EnableUserResult',
      480: 'ResourceNotFoundException',
      481: 'InvalidAccountStatusException',
    },
    detail: {
      tags: [],
      description:
        'Enables a user in the user pool. After being enabled, users can sign in to AppStream 2.0 and open applications from the stacks to which they are assigned.',
      operationId: 'EnableUser',
    },
  })
