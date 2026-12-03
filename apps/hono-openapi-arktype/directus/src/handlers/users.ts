import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  MetadataSchema,
  UsersSchema,
  BadRequestErrorResponse,
  ForbiddenErrorResponse,
  NoContentResponseResponse,
  NotFoundErrorResponse,
  RedirectResponseResponse,
  TooManyRequestsErrorResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      summary: 'List Users',
      description: 'List the users.',
      operationId: 'getUsers',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'data?': type(UsersSchema).array(), 'meta?': MetadataSchema }),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Users'],
    }),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'groupBy?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
        'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'meta?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'total_count' | 'filter_count'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    describeRoute({
      summary: 'Create a User',
      description: 'Create a new user.',
      operationId: 'createUser',
      responses: {
        '200': {
          description: 'Successful request',
          content: { 'application/json': { schema: resolver(type({ 'data?': UsersSchema })) } },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Users'],
    }),
    validator('json', UsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users',
    describeRoute({
      summary: 'Delete Multiple Users',
      description: 'Delete multiple existing users.',
      tags: ['Users'],
      operationId: 'deleteUsers',
      responses: { '204': NoContentResponseResponse, '401': UnauthorizedErrorResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users',
    describeRoute({
      summary: 'Update Multiple Users',
      description: 'Update multiple users at the same time.',
      tags: ['Users'],
      operationId: 'updateUsers',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': { schema: resolver(type({ 'data?': type(UsersSchema).array() })) },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    validator('json', type({ 'data?': UsersSchema, 'keys?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    describeRoute({
      summary: 'Retrieve a User',
      description: 'Retrieve a single user by unique identifier.',
      operationId: 'getUser',
      responses: {
        '200': {
          description: 'Successful request',
          content: { 'application/json': { schema: resolver(type({ 'data?': UsersSchema })) } },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Users'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id',
    describeRoute({
      summary: 'Delete a User',
      description: 'Delete an existing user',
      operationId: 'deleteUser',
      responses: {
        '204': NoContentResponseResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Users'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:id',
    describeRoute({
      summary: 'Update a User',
      description: 'Update an existing user',
      operationId: 'updateUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'data?': type({}) })) } },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Users'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator('json', UsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/tfa/disable',
    describeRoute({
      summary: 'Disable 2FA for User',
      description: 'Disables two-factor authentication for a specific user. Requires admin access.',
      operationId: 'disableUserTfa',
      responses: {
        '204': NoContentResponseResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      tags: ['Users'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/invite',
    describeRoute({
      summary: 'Invite User(s)',
      description:
        'Invites one or more users to this project. It creates a user with an invited status, and then sends an email to the user with instructions on how to activate their account.',
      operationId: 'invite',
      responses: {
        '204': NoContentResponseResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Users'],
    }),
    validator(
      'json',
      type({
        'email?': type('string').describe(
          'Email address or array of email addresses of the to-be-invited user(s).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/invite/accept',
    describeRoute({
      summary: 'Accept User Invite',
      description: 'Accepts and enables an invited user using a JWT invitation token.',
      operationId: 'acceptInvite',
      responses: {
        '204': NoContentResponseResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Users'],
    }),
    validator(
      'json',
      type({
        'token?': type('string').describe('Accept invite token.'),
        'password?': type('string').describe('Password of the user.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me',
    describeRoute({
      summary: 'Retrieve Current User',
      description: 'Retrieve the currently authenticated user.',
      operationId: 'getMe',
      responses: {
        '200': {
          description: 'Successful request',
          content: { 'application/json': { schema: resolver(type({ 'data?': UsersSchema })) } },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Users'],
    }),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/me',
    describeRoute({
      summary: 'Update Current User',
      description: 'Update the currently authenticated user.',
      operationId: 'updateMe',
      responses: {
        '200': {
          description: 'Successful request',
          content: { 'application/json': { schema: resolver(type({ 'data?': UsersSchema })) } },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/tfa/disable',
    describeRoute({
      summary: 'Disable 2FA',
      description: 'Disables two-factor authentication for the currently authenticated user.',
      operationId: 'meTfaDisable',
      responses: {
        '204': NoContentResponseResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/tfa/enable',
    describeRoute({
      summary: 'Enable 2FA',
      description: 'Enables two-factor authentication for the currently authenticated user.',
      operationId: 'meTfaEnable',
      responses: {
        '204': NoContentResponseResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
      },
      tags: ['Users'],
    }),
    validator(
      'json',
      type({
        secret: type('string').describe('The secret from the tfa/generate endpoint.'),
        otp: type('string').describe("One-time-password from the user's authenticator app."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/tfa/generate',
    describeRoute({
      summary: 'Generate 2FA Secret',
      description: 'Generates a TOTP secret and OTPauth URI for the currently authenticated user.',
      operationId: 'meTfaGenerate',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type({
                    'secret?': type('string').describe(
                      'Base32-encoded TOTP secret to store in the authenticator app.',
                    ),
                    'otpauth_url?': type('string').describe('OTPauth URI for QR code generation.'),
                  }),
                }),
              ),
            },
          },
        },
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
      },
      tags: ['Users'],
    }),
    validator(
      'json',
      type({
        'password?': type('string').describe(
          "The user's current password. Required when using the default authentication provider.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/me/track/page',
    describeRoute({
      summary: 'Update Last Page',
      description:
        'Updates the last used page field of the currently authenticated user. This is used internally to be able to open the Directus admin app from the last page you used.',
      operationId: 'updateLastUsedPageMe',
      responses: {
        '204': NoContentResponseResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Users'],
    }),
    validator(
      'json',
      type({ 'last_page?': type('string').describe('Path of the page you used last.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/register',
    describeRoute({
      summary: 'Register a New User',
      description: 'Register a new user with the configured self-registration settings.',
      operationId: 'registerUser',
      security: [],
      responses: {
        '204': NoContentResponseResponse,
        '400': BadRequestErrorResponse,
        '403': ForbiddenErrorResponse,
        '429': TooManyRequestsErrorResponse,
      },
      tags: ['Users'],
    }),
    validator(
      'json',
      type({
        email: type('string.email').describe('Email address of the new user.'),
        password: type('string').describe('Password for the new user.'),
        'first_name?': type('string').describe('First name of the new user.'),
        'last_name?': type('string').describe('Last name of the new user.'),
        'verification_url?': type('string.url').describe(
          'Custom URL for the email verification link.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/register/verify-email',
    describeRoute({
      summary: 'Verify Registration Email',
      description:
        'Verifies the email address for a newly registered user via the token from the verification email.',
      operationId: 'registerUserVerifyEmail',
      security: [],
      responses: {
        '302': RedirectResponseResponse,
        '400': BadRequestErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      tags: ['Users'],
    }),
    validator('query', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
