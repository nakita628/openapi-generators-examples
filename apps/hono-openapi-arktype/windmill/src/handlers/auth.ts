import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { LoginSchema, PasswordResetResponseSchema } from '../components'

export const authHandler = new Hono()
  .post(
    '/auth/login',
    describeRoute({
      security: [],
      summary: 'login with password',
      operationId: 'login',
      tags: ['user'],
      responses: {
        '200': {
          description:
            'Successfully authenticated. The session ID is returned in a cookie named `token` and as plaintext response. Preferred method of authorization is through the bearer token. The cookie is only for browser convenience.\n',
          headers: {
            'Set-Cookie': {
              schema: { type: 'string', example: 'token=abcde12345; Path=/; HttpOnly' },
            },
          },
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('json', LoginSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/login/totp/setup',
    describeRoute({
      security: [],
      summary: 'start the two-factor setup an instance requires, before a session exists',
      operationId: 'loginTotpSetup',
      tags: ['user'],
      responses: {
        '200': {
          description: 'the secret to register in an authenticator app',
          content: {
            'application/json': {
              schema: resolver(type({ secret: 'string', otpauth_url: 'string' })),
            },
          },
        },
      },
    }),
    validator('json', type({ email: 'string', password: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/login/totp/enable',
    describeRoute({
      security: [],
      summary: 'turn on the second factor started by loginTotpSetup and log in',
      operationId: 'loginTotpEnable',
      tags: ['user'],
      responses: {
        '200': {
          description:
            'Two-factor authentication is on and the session cookie is set. Returns the recovery codes, shown only once.\n',
          headers: { 'Set-Cookie': { schema: { type: 'string' } } },
          content: {
            'application/json': { schema: resolver(type({ recovery_codes: 'string[]' })) },
          },
        },
      },
    }),
    validator('json', type({ email: 'string', password: 'string', code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/logout',
    describeRoute({
      security: [],
      summary: 'logout',
      operationId: 'logout',
      tags: ['user'],
      responses: {
        '200': {
          description: 'clear cookies and clear token (if applicable)',
          headers: { 'Set-Cookie': { schema: { type: 'string' } } },
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/is_smtp_configured',
    describeRoute({
      security: [],
      summary: 'check if SMTP is configured for password reset',
      operationId: 'isSmtpConfigured',
      tags: ['user'],
      responses: {
        '200': {
          description: 'returns true if SMTP is configured',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/is_password_login_disabled',
    describeRoute({
      security: [],
      summary: 'check if password login is disabled instance-wide',
      operationId: 'isPasswordLoginDisabled',
      tags: ['user'],
      responses: {
        '200': {
          description: 'returns true if password login is disabled',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/request_password_reset',
    describeRoute({
      security: [],
      summary: 'request password reset email',
      operationId: 'requestPasswordReset',
      tags: ['user'],
      responses: {
        '200': {
          description: 'password reset email sent (if user exists)',
          content: { 'application/json': { schema: resolver(PasswordResetResponseSchema) } },
        },
        '400': { description: 'SMTP not configured' },
      },
    }),
    validator('json', type({ email: 'string.email' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/login_link/:token',
    describeRoute({
      security: [],
      summary: 'consume a single-use login link, set the session cookie and redirect',
      operationId: 'consumeLoginLink',
      tags: ['user'],
      responses: {
        '302': {
          description:
            'redirected to the post-login destination, or to /user/login_link_expired when the link is used, expired or unknown',
        },
      },
    }),
    validator('param', type({ token: 'string' })),
    validator('query', type({ 'rd?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/reset_password',
    describeRoute({
      security: [],
      summary: 'reset password using token',
      operationId: 'resetPassword',
      tags: ['user'],
      responses: {
        '200': {
          description: 'password reset successfully',
          content: { 'application/json': { schema: resolver(PasswordResetResponseSchema) } },
        },
        '400': { description: 'invalid or expired token' },
      },
    }),
    validator('json', type({ token: 'string', new_password: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
