import { Elysia, t } from 'elysia'
import {
  CheckPasswordStrengthNewUserRequestBodySchema,
  CheckPasswordStrengthNewUserResponseSchema,
  UserPasswordResetRequestBodySchema,
  UserPasswordResetRequestRequestBodySchema,
  UserPasswordResetRequestResponseSchema,
  UserPasswordResetResponseSchema,
  UserVerifyEmailResponseSchema,
  ValidateCreditCodeResponseSchema,
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    CheckPasswordStrengthNewUserRequestBody: CheckPasswordStrengthNewUserRequestBodySchema,
    CheckPasswordStrengthNewUserResponse: CheckPasswordStrengthNewUserResponseSchema,
    UserPasswordResetRequestBody: UserPasswordResetRequestBodySchema,
    UserPasswordResetRequestRequestBody: UserPasswordResetRequestRequestBodySchema,
    UserPasswordResetRequestResponse: UserPasswordResetRequestResponseSchema,
    UserPasswordResetResponse: UserPasswordResetResponseSchema,
    UserVerifyEmailResponse: UserVerifyEmailResponseSchema,
    ValidateCreditCodeResponse: ValidateCreditCodeResponseSchema,
  })
  .post('/user/password_strength', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CheckPasswordStrengthNewUserRequestBody',
    response: { 200: 'CheckPasswordStrengthNewUserResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Check password strength for a new user',
      operationId: 'CheckPasswordStrengthNewUser',
    },
  })
  .delete('/user/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.UserAccountDeleteParams,
    response: {
      204: t.Void(),
      400: UserModel.UserAccountDeleteResponse400,
      403: UserModel.UserAccountDeleteResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Delete user account',
      operationId: 'UserAccountDelete',
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    },
  })
  .post('/user/password_reset/:verification_code', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.UserPasswordResetParams,
    body: 'UserPasswordResetRequestBody',
    response: { 200: 'UserPasswordResetResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Confirm user password reset',
      operationId: 'UserPasswordReset',
    },
  })
  .post('/user/password_reset_request', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserPasswordResetRequestRequestBody',
    response: { 200: 'UserPasswordResetRequestResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Request user password reset',
      description: "<p>Request a password reset code to be sent to the user's email address.</p>",
      operationId: 'UserPasswordResetRequest',
    },
  })
  .post('/user/verify_email/:verification_code', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.UserVerifyEmailParams,
    response: { 200: 'UserVerifyEmailResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Confirm user email address',
      description:
        '<p>Confirm user email address after user has received the confirm code via email.</p>',
      operationId: 'UserVerifyEmail',
    },
  })
  .get('/user/credit_code/:credit_code', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.ValidateCreditCodeParams,
    response: { 200: 'ValidateCreditCodeResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Validate campaign credit code',
      operationId: 'ValidateCreditCode',
    },
  })
