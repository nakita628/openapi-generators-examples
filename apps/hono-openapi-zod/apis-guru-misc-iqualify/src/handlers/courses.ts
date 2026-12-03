import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(CourseResponseSchema)) } },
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
          content: { 'application/json': { schema: resolver(CourseMetaResponseSchema) } },
          description: 'Course detail',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find course by contentId',
      tags: ['Courses'],
    }),
    validator('param', z.object({ contentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/courses/:contentId/activations',
    describeRoute({
      description: 'Responds with all activations for the contentId provided.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ActivationResponseSchema) } },
          description: 'Activation list.',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find activations for a contentId',
      tags: ['Courses'],
    }),
    validator('param', z.object({ contentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/category',
    describeRoute({
      description: 'Add or update course category in the metadata of a course.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CourseMetaResponseSchema) } },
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
              schema: resolver(ErrorSchema),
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
    validator('param', z.object({ contentId: z.string() })),
    validator('json', z.strictObject({ category: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/level',
    describeRoute({
      description: 'Add or update the course level in the metadata of a course.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CourseMetaResponseSchema) } },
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
              schema: resolver(ErrorSchema),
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
    validator('param', z.object({ contentId: z.string() })),
    validator('json', z.strictObject({ level: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/tags',
    describeRoute({
      description: 'Add or update course tags in the metadata of a course.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CourseMetaResponseSchema) } },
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
              schema: resolver(ErrorSchema),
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
    validator('param', z.object({ contentId: z.string() })),
    validator('json', z.strictObject({ tags: z.array(z.string()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/topic',
    describeRoute({
      description: 'Add or update the course topic in the metadata of a course.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CourseMetaResponseSchema) } },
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
              schema: resolver(ErrorSchema),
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
    validator('param', z.object({ contentId: z.string() })),
    validator('json', z.strictObject({ topic: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/courses/:contentId/permissions',
    describeRoute({
      description: 'Responds with users who have access to a specific course by contentId.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserPermissionSchema) } },
          description: 'List of users who have access to the content ID provided.',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find users who have access to the contentId provided',
      tags: ['Courses'],
    }),
    validator('param', z.object({ contentId: z.string() })),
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
              schema: resolver(z.object({ contentId: z.string().exactOptional() })),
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
              schema: resolver(ErrorSchema),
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
    validator('param', z.object({ rootContentId: z.string(), userEmail: z.string() })),
    validator(
      'json',
      z.object({
        isBuilder: z.boolean().default(true).exactOptional(),
        isReviewer: z.boolean().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
