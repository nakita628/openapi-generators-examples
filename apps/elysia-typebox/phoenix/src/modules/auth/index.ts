import { Elysia } from 'elysia'
import { AuthModel } from './model'

export const auth = new Elysia()
  .post('/auth/login', () => { throw new Error('Not implemented') }, {
    response: { 200: AuthModel._login_auth_login_postResponse200 },
    detail: {
      tags: [],
      summary: ' Login',
      description: 'Authenticate user via email/password and return access/refresh tokens.',
      operationId: '_login_auth_login_post',
    },
  })
  .get('/auth/logout', () => { throw new Error('Not implemented') }, {
    response: { 200: AuthModel._logout_auth_logout_getResponse200 },
    detail: {
      tags: [],
      summary: ' Logout',
      description:
        'Log out of every browser session by revoking its tokens, and clear the cookies.',
      operationId: '_logout_auth_logout_get',
    },
  })
  .post('/auth/refresh', () => { throw new Error('Not implemented') }, {
    response: { 200: AuthModel._refresh_tokens_auth_refresh_postResponse200 },
    detail: {
      tags: [],
      summary: ' Refresh Tokens',
      description: 'Refresh access and refresh tokens.',
      operationId: '_refresh_tokens_auth_refresh_post',
    },
  })
  .post('/auth/password-reset-email', () => { throw new Error('Not implemented') }, {
    response: { 200: AuthModel._initiate_password_reset_auth_password_reset_email_postResponse200 },
    detail: {
      tags: [],
      summary: ' Initiate Password Reset',
      description: 'Send password reset email to user.',
      operationId: '_initiate_password_reset_auth_password_reset_email_post',
    },
  })
  .post('/auth/password-reset', () => { throw new Error('Not implemented') }, {
    response: { 200: AuthModel._reset_password_auth_password_reset_postResponse200 },
    detail: {
      tags: [],
      summary: ' Reset Password',
      description: 'Reset user password using a valid reset token.',
      operationId: '_reset_password_auth_password_reset_post',
    },
  })
  .post('/auth/ldap/login', () => { throw new Error('Not implemented') }, {
    response: { 200: AuthModel._ldap_login_auth_ldap_login_postResponse200 },
    detail: {
      tags: [],
      summary: ' Ldap Login',
      description: 'Authenticate user via LDAP and return access/refresh tokens.',
      operationId: '_ldap_login_auth_ldap_login_post',
    },
  })
