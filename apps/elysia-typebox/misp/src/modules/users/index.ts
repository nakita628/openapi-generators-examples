import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  NotFoundApiErrorSchema,
  NotFoundUserTotpDeleteErrorSchema,
  UnauthorizedApiErrorSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    NotFoundApiError: NotFoundApiErrorSchema,
    NotFoundUserTotpDeleteError: NotFoundUserTotpDeleteErrorSchema,
    UnauthorizedApiError: UnauthorizedApiErrorSchema,
  })
  .post('/users/initiatePasswordReset/:userId/:firstTimeReset', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.resetUserPasswordParams,
    response: {
      200: UsersModel.resetUserPasswordResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Users'], summary: 'Reset user password', operationId: 'resetUserPassword' },
  })
  .delete('/users/totp_delete/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUserTotpParams,
    response: {
      200: UsersModel.deleteUserTotpResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundUserTotpDeleteError',
      default: 'ApiError',
    },
    detail: { tags: ['Users'], summary: 'Delete user TOTP', operationId: 'deleteUserTotp' },
  })
