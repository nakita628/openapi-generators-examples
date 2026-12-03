import { Elysia, t } from 'elysia'
import {
  ChangePasswordSchemaSchema,
  EmailSchemaSchema,
  LoginSchemaSchema,
  RoleSchemaSchema,
  TokenUserSchemaSchema,
  UserSchemaSchema,
  ValidatePasswordSchemaSchema,
} from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({
    ChangePasswordSchema: ChangePasswordSchemaSchema,
    EmailSchema: EmailSchemaSchema,
    LoginSchema: LoginSchemaSchema,
    RoleSchema: RoleSchemaSchema,
    TokenUserSchema: TokenUserSchemaSchema,
    UserSchema: UserSchemaSchema,
    ValidatePasswordSchema: ValidatePasswordSchemaSchema,
  })
  .post('/auth/simple/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LoginSchema',
    response: { 200: 'UserSchema', 401: AuthModel.loginResponse401 },
    detail: {
      tags: ['Auth'],
      summary: 'Log in',
      description: 'Logs in the user and creates an active session',
      operationId: 'login',
    },
  })
  .get('/auth/reset/validate', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'TokenUserSchema',
      401: AuthModel.validateTokenResponse401,
      415: AuthModel.validateTokenResponse415,
    },
    detail: {
      tags: ['Auth'],
      summary: 'Validates a token',
      description: 'If the token is valid returns the user that owns the token',
      operationId: 'validateToken',
    },
  })
  .post('/auth/reset/password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChangePasswordSchema',
    response: {
      200: t.Void(),
      401: AuthModel.changePasswordResponse401,
      403: AuthModel.changePasswordResponse403,
      415: AuthModel.changePasswordResponse415,
    },
    detail: {
      tags: ['Auth'],
      summary: 'Changes a user password',
      description:
        'Allows users with a valid reset token to reset their password without remembering their old password',
      operationId: 'changePassword',
    },
  })
  .post('/auth/reset/validate-password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ValidatePasswordSchema',
    response: {
      200: t.Void(),
      400: AuthModel.validatePasswordResponse400,
      415: AuthModel.validatePasswordResponse415,
    },
    detail: {
      tags: ['Auth'],
      summary: 'Validates password',
      description:
        'Verifies that the password adheres to the [Unleash password guidelines](https://docs.getunleash.io/using-unleash/deploy/configuring-unleash#securing-unleash)',
      operationId: 'validatePassword',
    },
  })
  .post('/auth/reset/password-email', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmailSchema',
    response: {
      200: t.Void(),
      401: AuthModel.sendResetPasswordEmailResponse401,
      404: AuthModel.sendResetPasswordEmailResponse404,
      415: AuthModel.sendResetPasswordEmailResponse415,
    },
    detail: {
      tags: ['Auth'],
      summary: 'Reset password',
      description:
        'Requests a password reset email for the user. This email can be used to reset the password for a user that has forgotten their password',
      operationId: 'sendResetPasswordEmail',
    },
  })
