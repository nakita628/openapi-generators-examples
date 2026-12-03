import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(v.object({ data: v.array(UsersSchema), meta: MetadataSchema })),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
        backlink: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        meta: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['total_count', 'filter_count'])),
            ),
          ]),
        ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: UsersSchema }))) },
          },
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
            'application/json': {
              schema: resolver(v.partial(v.object({ data: v.array(UsersSchema) }))),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          search: v.string(),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: UsersSchema, keys: v.array(v.string()) }))),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: UsersSchema }))) },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Users'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: v.object({}) }))) },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Users'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    ),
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
      v.partial(
        v.object({
          email: v.pipe(
            v.string(),
            v.description(
              'Email address or array of email addresses of the to-be-invited user(s).',
            ),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          token: v.pipe(
            v.string(),
            v.description('Accept invite token.'),
            v.metadata({ examples: ['eyJh...KmUk'] }),
          ),
          password: v.pipe(
            v.string(),
            v.description('Password of the user.'),
            v.metadata({ examples: ['d1r3ctu5'] }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: UsersSchema }))) },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Users'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: UsersSchema }))) },
          },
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
      v.object({
        secret: v.pipe(
          v.string(),
          v.description('The secret from the tfa/generate endpoint.'),
          v.metadata({ examples: ['JBSWY3DPEHPK3PXP'] }),
        ),
        otp: v.pipe(
          v.string(),
          v.description("One-time-password from the user's authenticator app."),
          v.metadata({ examples: ['123456'] }),
        ),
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
                v.partial(
                  v.object({
                    data: v.partial(
                      v.object({
                        secret: v.pipe(
                          v.string(),
                          v.description(
                            'Base32-encoded TOTP secret to store in the authenticator app.',
                          ),
                          v.metadata({ examples: ['JBSWY3DPEHPK3PXP'] }),
                        ),
                        otpauth_url: v.pipe(
                          v.string(),
                          v.description('OTPauth URI for QR code generation.'),
                          v.metadata({
                            examples: [
                              'otpauth://totp/Directus:admin%40example.com?secret=JBSWY3DPEHPK3PXP&issuer=Directus',
                            ],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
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
      v.partial(
        v.object({
          password: v.pipe(
            v.string(),
            v.description(
              "The user's current password. Required when using the default authentication provider.",
            ),
            v.metadata({ examples: ['password'] }),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          last_page: v.pipe(v.string(), v.description('Path of the page you used last.')),
        }),
      ),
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
      v.object({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Email address of the new user.'),
          v.metadata({ examples: ['user@example.com'] }),
        ),
        password: v.pipe(
          v.string(),
          v.description('Password for the new user.'),
          v.metadata({ examples: ['password'] }),
        ),
        first_name: v.optional(
          v.pipe(
            v.string(),
            v.description('First name of the new user.'),
            v.metadata({ examples: ['Jane'] }),
          ),
        ),
        last_name: v.optional(
          v.pipe(
            v.string(),
            v.description('Last name of the new user.'),
            v.metadata({ examples: ['Doe'] }),
          ),
        ),
        verification_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('Custom URL for the email verification link.'),
            v.metadata({ examples: ['https://example.com/verify'] }),
          ),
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
    validator('query', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
