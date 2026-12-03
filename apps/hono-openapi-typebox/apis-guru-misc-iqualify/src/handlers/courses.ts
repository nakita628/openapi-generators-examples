import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const coursesHandler = new Hono()
  .get(
    '/courses',
    describeRoute({
      description: 'Responds with all courses (draft and published.)',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CourseResponseSchema))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(CourseMetaResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ contentId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/courses/:contentId/activations',
    describeRoute({
      description: 'Responds with all activations for the contentId provided.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ActivationResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ contentId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/category',
    describeRoute({
      description: 'Add or update course category in the metadata of a course.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CourseMetaResponseSchema)) },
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
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ contentId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ category: Type.Optional(Type.String()) }, { additionalProperties: false }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(CourseMetaResponseSchema)) },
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
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ contentId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ level: Type.Optional(Type.String()) }, { additionalProperties: false }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(CourseMetaResponseSchema)) },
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
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ contentId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { tags: Type.Optional(Type.Array(Type.String())) },
          { additionalProperties: false },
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
            'application/json': { schema: resolver(toStandardSchemaV1(CourseMetaResponseSchema)) },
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
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ contentId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ topic: Type.Optional(Type.String()) }, { additionalProperties: false }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(UserPermissionSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ contentId: Type.String() }))),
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
                toStandardSchemaV1(Type.Object({ contentId: Type.Optional(Type.String()) })),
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
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      toStandardSchemaV1(Type.Object({ rootContentId: Type.String(), userEmail: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          isBuilder: Type.Optional(Type.Boolean({ default: true })),
          isReviewer: Type.Optional(Type.Boolean({ default: false })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
