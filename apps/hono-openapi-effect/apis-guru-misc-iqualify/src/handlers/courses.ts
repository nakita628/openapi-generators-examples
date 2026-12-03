import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  ActivationResponseSchema,
  CourseMetaResponseSchema,
  CourseResponseSchema,
  ErrorSchema,
  UserPermissionSchema,
  AccessDeniedErrorResponse,
  NotAuthorizedErrorResponse,
  ObjectNotFoundErrorResponse,
} from '../components'

export const coursesHandler = new Hono()
  .get(
    '/courses',
    describeRoute({
      description: 'Responds with all courses (draft and published.)',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CourseResponseSchema))),
            },
          },
          description: 'All courses (draft and published) in the organisation.',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
      },
      summary: 'Find courses',
      tags: ['Courses'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/courses/:contentId',
    describeRoute({
      description: 'Responds with a course matching the contentId.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CourseMetaResponseSchema)),
            },
          },
          description: 'Course detail',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find course by contentId',
      tags: ['Courses'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/courses/:contentId/activations',
    describeRoute({
      description: 'Responds with all activations for the contentId provided.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ActivationResponseSchema)),
            },
          },
          description: 'Activation list.',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find activations for a contentId',
      tags: ['Courses'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/category',
    describeRoute({
      description: 'Add or update course category in the metadata of a course.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CourseMetaResponseSchema)),
            },
          },
          description: 'Course detail',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                SchemaAdditionalPropertiesError: {
                  $ref: '#/components/examples/SchemaAdditionalPropertiesError',
                },
                SchemaRequiredError: { $ref: '#/components/examples/SchemaRequiredError' },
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
      summary: 'Update course category',
      tags: ['Course metadata'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ category: Schema.optionalKey(Schema.String) }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['category'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/level',
    describeRoute({
      description: 'Add or update the course level in the metadata of a course.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CourseMetaResponseSchema)),
            },
          },
          description: 'Course detail',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                SchemaAdditionalPropertiesError: {
                  $ref: '#/components/examples/SchemaAdditionalPropertiesError',
                },
                SchemaRequiredError: { $ref: '#/components/examples/SchemaRequiredError' },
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
      summary: 'Update course level',
      tags: ['Course metadata'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ level: Schema.optionalKey(Schema.String) }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['level'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/tags',
    describeRoute({
      description: 'Add or update course tags in the metadata of a course.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CourseMetaResponseSchema)),
            },
          },
          description: 'Course detail',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                SchemaAdditionalPropertiesError: {
                  $ref: '#/components/examples/SchemaAdditionalPropertiesError',
                },
                SchemaRequiredError: { $ref: '#/components/examples/SchemaRequiredError' },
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
      summary: 'Update course tags',
      tags: ['Course metadata'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ tags: Schema.optionalKey(Schema.Array(Schema.String)) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['tags'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/topic',
    describeRoute({
      description: 'Add or update the course topic in the metadata of a course.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CourseMetaResponseSchema)),
            },
          },
          description: 'Course detail',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                SchemaAdditionalPropertiesError: {
                  $ref: '#/components/examples/SchemaAdditionalPropertiesError',
                },
                SchemaRequiredError: { $ref: '#/components/examples/SchemaRequiredError' },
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
      summary: 'Update course topic',
      tags: ['Course metadata'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ topic: Schema.optionalKey(Schema.String) }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['topic'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/courses/:contentId/permissions',
    describeRoute({
      description: 'Responds with users who have access to a specific course by contentId.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserPermissionSchema)),
            },
          },
          description: 'List of users who have access to the content ID provided.',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find users who have access to the contentId provided',
      tags: ['Courses'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/courses/:rootContentId/permissions/:userEmail',
    describeRoute({
      description: 'Provide a user with access to a specific course by rootContentId.',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ contentId: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'user successfully added to the course with the specified permission.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                MultipleObjectsError: { $ref: '#/components/examples/MultipleObjectsError' },
                ObjectIsNotError: { $ref: '#/components/examples/ObjectIsNotError' },
                SchemaRequiredError: { $ref: '#/components/examples/SchemaRequiredError' },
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
      summary: 'Update course access',
      tags: ['Courses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ rootContentId: Schema.String, userEmail: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isBuilder: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          isReviewer: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
