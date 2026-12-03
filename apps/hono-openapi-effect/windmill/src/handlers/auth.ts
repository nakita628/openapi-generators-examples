import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(LoginSchema)),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ secret: Schema.String, otpauth_url: Schema.String }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String, password: Schema.String })),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ recovery_codes: Schema.Array(Schema.String) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ email: Schema.String, password: Schema.String, code: Schema.String }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PasswordResetResponseSchema)),
            },
          },
        },
        '400': { description: 'SMTP not configured' },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ rd: Schema.optionalKey(Schema.String) })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PasswordResetResponseSchema)),
            },
          },
        },
        '400': { description: 'invalid or expired token' },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String, new_password: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
