import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  data: z.array(UsersSchema).exactOptional(),
                  meta: MetadataSchema.exactOptional(),
                }),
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
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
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
            'application/json': {
              schema: resolver(z.object({ data: UsersSchema.exactOptional() })),
            },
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
              schema: resolver(z.object({ data: z.array(UsersSchema).exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({ data: UsersSchema.exactOptional(), keys: z.array(z.string()).exactOptional() }),
    ),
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
            'application/json': {
              schema: resolver(z.object({ data: UsersSchema.exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Users'],
    }),
    validator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    validator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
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
            'application/json': {
              schema: resolver(z.object({ data: z.object({}).exactOptional() })),
            },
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
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    validator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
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
      z.object({
        email: z
          .string()
          .meta({
            description: 'Email address or array of email addresses of the to-be-invited user(s).',
          })
          .exactOptional(),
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
      z.object({
        token: z
          .string()
          .meta({ description: 'Accept invite token.', examples: ['eyJh...KmUk'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Password of the user.', examples: ['d1r3ctu5'] })
          .exactOptional(),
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
          content: {
            'application/json': {
              schema: resolver(z.object({ data: UsersSchema.exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
          content: {
            'application/json': {
              schema: resolver(z.object({ data: UsersSchema.exactOptional() })),
            },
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
      z.object({
        secret: z
          .string()
          .meta({
            description: 'The secret from the tfa/generate endpoint.',
            examples: ['JBSWY3DPEHPK3PXP'],
          }),
        otp: z
          .string()
          .meta({
            description: "One-time-password from the user's authenticator app.",
            examples: ['123456'],
          }),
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
                z.object({
                  data: z
                    .object({
                      secret: z
                        .string()
                        .meta({
                          description:
                            'Base32-encoded TOTP secret to store in the authenticator app.',
                          examples: ['JBSWY3DPEHPK3PXP'],
                        })
                        .exactOptional(),
                      otpauth_url: z
                        .string()
                        .meta({
                          description: 'OTPauth URI for QR code generation.',
                          examples: [
                            'otpauth://totp/Directus:admin%40example.com?secret=JBSWY3DPEHPK3PXP&issuer=Directus',
                          ],
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
      z.object({
        password: z
          .string()
          .meta({
            description:
              "The user's current password. Required when using the default authentication provider.",
            examples: ['password'],
          })
          .exactOptional(),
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
      z.object({
        last_page: z
          .string()
          .meta({ description: 'Path of the page you used last.' })
          .exactOptional(),
      }),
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
      z.object({
        email: z
          .email()
          .meta({ description: 'Email address of the new user.', examples: ['user@example.com'] }),
        password: z
          .string()
          .meta({ description: 'Password for the new user.', examples: ['password'] }),
        first_name: z
          .string()
          .meta({ description: 'First name of the new user.', examples: ['Jane'] })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ description: 'Last name of the new user.', examples: ['Doe'] })
          .exactOptional(),
        verification_url: z
          .url()
          .meta({
            description: 'Custom URL for the email verification link.',
            examples: ['https://example.com/verify'],
          })
          .exactOptional(),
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
    validator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
