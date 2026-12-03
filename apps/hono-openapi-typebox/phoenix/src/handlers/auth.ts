import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const authHandler = new Hono()
  .post(
    '/auth/login',
    describeRoute({
      summary: ' Login',
      description: 'Authenticate user via email/password and return access/refresh tokens.',
      operationId: '_login_auth_login_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/logout',
    describeRoute({
      summary: ' Logout',
      description:
        'Log out of every browser session by revoking its tokens, and clear the cookies.',
      operationId: '_logout_auth_logout_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/refresh',
    describeRoute({
      summary: ' Refresh Tokens',
      description: 'Refresh access and refresh tokens.',
      operationId: '_refresh_tokens_auth_refresh_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/password-reset-email',
    describeRoute({
      summary: ' Initiate Password Reset',
      description: 'Send password reset email to user.',
      operationId: '_initiate_password_reset_auth_password_reset_email_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/password-reset',
    describeRoute({
      summary: ' Reset Password',
      description: 'Reset user password using a valid reset token.',
      operationId: '_reset_password_auth_password_reset_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/ldap/login',
    describeRoute({
      summary: ' Ldap Login',
      description: 'Authenticate user via LDAP and return access/refresh tokens.',
      operationId: '_ldap_login_auth_ldap_login_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
