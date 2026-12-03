import { Elysia, t } from 'elysia'
import { LoginSchema, PasswordResetResponseSchema } from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({ Login: LoginSchema, PasswordResetResponse: PasswordResetResponseSchema })
  .post('/auth/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Login',
    response: { 200: t.Void() },
    detail: { tags: ['user'], summary: 'login with password', operationId: 'login' },
  })
  .post('/auth/login/totp/setup', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.loginTotpSetupBody,
    response: { 200: AuthModel.loginTotpSetupResponse200 },
    detail: {
      tags: ['user'],
      summary: 'start the two-factor setup an instance requires, before a session exists',
      operationId: 'loginTotpSetup',
    },
  })
  .post('/auth/login/totp/enable', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.loginTotpEnableBody,
    response: { 200: AuthModel.loginTotpEnableResponse200 },
    detail: {
      tags: ['user'],
      summary: 'turn on the second factor started by loginTotpSetup and log in',
      operationId: 'loginTotpEnable',
    },
  })
  .post('/auth/logout', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['user'], summary: 'logout', operationId: 'logout' },
  })
  .get('/auth/is_smtp_configured', () => { throw new Error('Not implemented') }, {
    response: { 200: AuthModel.isSmtpConfiguredResponse200 },
    detail: {
      tags: ['user'],
      summary: 'check if SMTP is configured for password reset',
      operationId: 'isSmtpConfigured',
    },
  })
  .get('/auth/is_password_login_disabled', () => { throw new Error('Not implemented') }, {
    response: { 200: AuthModel.isPasswordLoginDisabledResponse200 },
    detail: {
      tags: ['user'],
      summary: 'check if password login is disabled instance-wide',
      operationId: 'isPasswordLoginDisabled',
    },
  })
  .post('/auth/request_password_reset', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.requestPasswordResetBody,
    response: { 200: 'PasswordResetResponse', 400: t.Void() },
    detail: {
      tags: ['user'],
      summary: 'request password reset email',
      operationId: 'requestPasswordReset',
    },
  })
  .get('/auth/login_link/:token', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AuthModel.consumeLoginLinkParams,
    query: AuthModel.consumeLoginLinkQuery,
    response: { 302: t.Void() },
    detail: {
      tags: ['user'],
      summary: 'consume a single-use login link, set the session cookie and redirect',
      operationId: 'consumeLoginLink',
    },
  })
  .post('/auth/reset_password', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.resetPasswordBody,
    response: { 200: 'PasswordResetResponse', 400: t.Void() },
    detail: { tags: ['user'], summary: 'reset password using token', operationId: 'resetPassword' },
  })
