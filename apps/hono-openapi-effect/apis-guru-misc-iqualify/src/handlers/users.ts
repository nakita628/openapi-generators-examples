import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  ErrorSchema,
  LearnerResponseSchema,
  OfferingMetadataResponseSchema,
  SuspendedRequestSchema,
  TransferRequestSchema,
  UserSchema,
  UserBadgeSchema,
  UserResponseSchema,
  AccessDeniedErrorResponse,
  NotAuthorizedErrorResponse,
  ObjectNotFoundErrorResponse,
} from '../components'

export const usersHandler = new Hono()
  .post(
    '/users',
    describeRoute({
      description: 'Creates a new user.',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
          },
          description: 'user added',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                ObjectExistsError: { $ref: '#/components/examples/ObjectExistsError' },
                SchemaEmailError: { $ref: '#/components/examples/SchemaEmailError' },
                SchemaFormatError: { $ref: '#/components/examples/SchemaFormatError' },
                SchemaMinLengthError: { $ref: '#/components/examples/SchemaMinLengthError' },
                SchemaTypeError: { $ref: '#/components/examples/SchemaTypeError' },
                UserSuspendedError: { $ref: '#/components/examples/UserSuspendedError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Add new user',
      tags: ['Users in iQualify'],
    }),
    validator('json', Schema.toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/all/progress',
    describeRoute({
      description: "Responds with all learners' progress in all offerings.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Struct({
                        progress: Schema.optionalKey(Schema.Array(LearnerResponseSchema)),
                      }),
                    ),
                    top: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              ),
            },
          },
          description: 'Learners progress',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                ApiValidationError: { $ref: '#/components/examples/ApiValidationError' },
                SchemaQueryError: { $ref: '#/components/examples/SchemaQueryError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
      },
      summary: 'Find learner progress in all offerings',
      tags: ['Learner activity'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
          $orderby: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail',
    describeRoute({
      description: 'Responds with a user matching the specified email.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
          },
          description: 'user data',
        },
        '400': {
          content: {
            'application/json': {
              examples: { SchemaEmailError: { $ref: '#/components/examples/SchemaEmailError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find user by email',
      tags: ['Users in iQualify'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userEmail',
    describeRoute({
      description: 'Updates the specified user by email.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
          },
          description: 'user updated',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                ObjectExistsError: { $ref: '#/components/examples/ObjectExistsError' },
                SchemaEmailError: { $ref: '#/components/examples/SchemaEmailError' },
                SchemaFormatError: { $ref: '#/components/examples/SchemaFormatError' },
                SchemaMinLengthError: { $ref: '#/components/examples/SchemaMinLengthError' },
                SchemaTypeError: { $ref: '#/components/examples/SchemaTypeError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Update user',
      tags: ['Users in iQualify'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail/badges',
    describeRoute({
      description: 'Responds with all badges that the specified user has been awarded.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UserBadgeSchema))),
            },
          },
          description: "user's badges",
        },
        '400': {
          content: {
            'application/json': {
              examples: { SchemaEmailError: { $ref: '#/components/examples/SchemaEmailError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: "Find user's badges",
      tags: ['Badges'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userEmail/invite-email',
    describeRoute({
      description: 'Re-sends an invitation e-mail to the specified user.',
      responses: {
        '204': { description: 'successfully requested invitation e-mail sending' },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Resend invitation email',
      tags: ['Users in iQualify'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail/offerings',
    describeRoute({
      description: 'Responds with all offerings that the user in.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(OfferingMetadataResponseSchema)),
              ),
            },
          },
          description: "user's offerings",
        },
        '400': {
          content: {
            'application/json': {
              examples: { SchemaEmailError: { $ref: '#/components/examples/SchemaEmailError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: "Find user's offerings",
      tags: ['Users in iQualify'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userEmail/offerings',
    describeRoute({
      description: 'Adds a user to an array of offerings by offeringId.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(OfferingMetadataResponseSchema)),
              ),
            },
          },
          description: "user's offerings",
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                MissingInfoError: { $ref: '#/components/examples/MissingInfoError' },
                SchemaEmailError: { $ref: '#/components/examples/SchemaEmailError' },
                SchemaTypeError: { $ref: '#/components/examples/SchemaTypeError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Adds the user to the specified offerings as a learner',
      tags: ['Users in iQualify'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail/offerings/:offeringId/progress',
    describeRoute({
      description: "Responds with the learner's progress in a specified offering.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    completion: Schema.optionalKey(Schema.String),
                    email: Schema.optionalKey(Schema.String),
                    firstName: Schema.optionalKey(Schema.String),
                    id: Schema.optionalKey(Schema.String),
                    lastName: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: "user's offerings",
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                SchemaEmailError: { $ref: '#/components/examples/SchemaEmailError' },
                UserNotInOfferingError: { $ref: '#/components/examples/UserNotInOfferingError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: "Find learner's progress in a specified offering",
      tags: ['Learner activity'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
          offeringId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userEmail/permissions/:permissionName',
    describeRoute({
      description: 'Adds additional permissions to the specified user.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
          },
          description: 'permission successfully added to user',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                MissingInfoError: { $ref: '#/components/examples/MissingInfoError' },
                ObjectAlreadyIsError: { $ref: '#/components/examples/ObjectAlreadyIsError' },
                SchemaAllowedValuesError: {
                  $ref: '#/components/examples/SchemaAllowedValuesError',
                },
                SchemaEmailError: { $ref: '#/components/examples/SchemaEmailError' },
                SchemaTypeError: { $ref: '#/components/examples/SchemaTypeError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Add permission to user',
      tags: ['Users in iQualify'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
          permissionName: Schema.Literals(['builder', 'manager']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userEmail/progress',
    describeRoute({
      description: "Responds with the specified learner's progress in all offerings.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LearnerResponseSchema)),
            },
          },
          description: 'Learner Progress',
        },
        '400': {
          content: {
            'application/json': {
              examples: { SchemaEmailError: { $ref: '#/components/examples/SchemaEmailError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: "Find learner's progress in offerings",
      tags: ['Learner activity'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userEmail/suspend',
    describeRoute({
      description: "Suspends the specified user's account.",
      responses: {
        '204': { description: 'User suspended.' },
        '400': {
          content: {
            'application/json': {
              examples: {
                InvalidParameterError: { $ref: '#/components/examples/InvalidParameterError' },
                ObjectExistsError: { $ref: '#/components/examples/ObjectExistsError' },
                SchemaEmailError: { $ref: '#/components/examples/SchemaEmailError' },
                SchemaFormatError: { $ref: '#/components/examples/SchemaFormatError' },
                SchemaTypeError: { $ref: '#/components/examples/SchemaTypeError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Suspend user',
      tags: ['Users in iQualify'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SuspendedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userEmail/transfer',
    describeRoute({
      description: "Moves the user's access and progress from one offering to another.",
      responses: {
        '200': { description: 'Updated user information' },
        '400': {
          content: {
            'application/json': {
              examples: {
                ContentDoNotMatchError: { $ref: '#/components/examples/ContentDoNotMatchError' },
                InvalidSourceAndTargetError: {
                  $ref: '#/components/examples/InvalidSourceAndTargetError',
                },
                SchemaEmailError: { $ref: '#/components/examples/SchemaEmailError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Transfer a user between offerings',
      tags: ['Offering learners'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TransferRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
