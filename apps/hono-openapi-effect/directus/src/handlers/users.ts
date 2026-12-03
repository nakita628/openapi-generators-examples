import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(UsersSchema)),
                    meta: Schema.optionalKey(MetadataSchema),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          groupBy: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          export: Schema.optionalKey(Schema.Literals(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
          backlink: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          meta: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.Literals(['total_count', 'filter_count']))),
              ),
            ]),
          ),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UsersSchema) })),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Users'],
    }),
    validator('json', Schema.toStandardSchemaV1(UsersSchema)),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(UsersSchema)) }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(UsersSchema),
          keys: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UsersSchema) })),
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
          }),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Struct({})) }),
                ),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UsersSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
          }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Email address or array of email addresses of the to-be-invited user(s).',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Accept invite token.',
              jsonSchemaExamples: ['eyJh...KmUk'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Password of the user.',
              jsonSchemaExamples: ['d1r3ctu5'],
            }),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UsersSchema) })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UsersSchema) })),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          secret: Schema.String.annotate({
            description: 'The secret from the tfa/generate endpoint.',
            jsonSchemaExamples: ['JBSWY3DPEHPK3PXP'],
          }),
          otp: Schema.String.annotate({
            description: "One-time-password from the user's authenticator app.",
            jsonSchemaExamples: ['123456'],
          }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Struct({
                        secret: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Base32-encoded TOTP secret to store in the authenticator app.',
                            jsonSchemaExamples: ['JBSWY3DPEHPK3PXP'],
                          }),
                        ),
                        otpauth_url: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'OTPauth URI for QR code generation.',
                            jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The user's current password. Required when using the default authentication provider.",
              jsonSchemaExamples: ['password'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          last_page: Schema.optionalKey(
            Schema.String.annotate({ description: 'Path of the page you used last.' }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({
            description: 'Email address of the new user.',
            jsonSchemaExamples: ['user@example.com'],
          }),
          password: Schema.String.annotate({
            description: 'Password for the new user.',
            jsonSchemaExamples: ['password'],
          }),
          first_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'First name of the new user.',
              jsonSchemaExamples: ['Jane'],
            }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Last name of the new user.',
              jsonSchemaExamples: ['Doe'],
            }),
          ),
          verification_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'Custom URL for the email verification link.',
              jsonSchemaExamples: ['https://example.com/verify'],
            }),
          ),
        }),
      ),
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
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
