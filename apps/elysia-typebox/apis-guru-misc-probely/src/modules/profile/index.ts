import { Elysia } from 'elysia'
import {
  ChangedBySchema,
  UserSchema,
  ChangedSchema,
  IdSchema,
  PasswordSchema,
  UserEmailSchema,
  UserIdSchema,
  UserIsActiveSchema,
  UserIsAdminSchema,
  UserIsBillingAdminSchema,
  UserNameSchema,
  UserTitleSchema,
} from '../../components/schemas'
import { ProfileModel } from './model'

export const profile = new Elysia()
  .model({
    ChangedBy: ChangedBySchema,
    User: UserSchema,
    Changed: ChangedSchema,
    Id: IdSchema,
    Password: PasswordSchema,
    UserEmail: UserEmailSchema,
    UserId: UserIdSchema,
    UserIsActive: UserIsActiveSchema,
    UserIsAdmin: UserIsAdminSchema,
    UserIsBillingAdmin: UserIsBillingAdminSchema,
    UserName: UserNameSchema,
    UserTitle: UserTitleSchema,
  })
  .get('/profile', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProfileModel.getProfileQuery,
    response: { 200: 'User' },
    detail: { tags: ['Users'], summary: 'User data', operationId: 'getProfile' },
  })
  .post('/profile/change_password', ({ body }) => { throw new Error('Not implemented') }, {
    body: ProfileModel.postProfileChange_passwordBody,
    response: {
      200: ProfileModel.postProfileChange_passwordResponse200,
      400: ProfileModel.postProfileChange_passwordResponse400,
      401: ProfileModel.postProfileChange_passwordResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Change user password',
      description:
        'Our password policy requires a minimum password length of 10 chars with\nat least one symbol or number.\n',
      operationId: 'postProfileChange_password',
    },
  })
