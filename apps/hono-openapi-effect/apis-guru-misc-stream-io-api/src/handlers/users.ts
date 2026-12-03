import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  APIErrorSchema,
  DeactivateUserRequestSchema,
  DeactivateUserResponseSchema,
  DeactivateUsersRequestSchema,
  DeactivateUsersResponseSchema,
  DeleteUserResponseSchema,
  DeleteUsersRequestSchema,
  DeleteUsersResponseSchema,
  ExportUserResponseSchema,
  ReactivateUserRequestSchema,
  ReactivateUserResponseSchema,
  ReactivateUsersRequestSchema,
  ReactivateUsersResponseSchema,
  ResponseSchema,
  RestoreUsersRequestSchema,
  SendUserCustomEventRequestSchema,
  UpdateUserPartialRequestSchema,
  UpdateUsersRequestSchema,
  UpdateUsersResponseSchema,
  UsersResponseSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      description: 'Find and filter users',
      operationId: 'QueryUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UsersResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Bad request',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Query users',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    describeRoute({
      description: 'Update or create users in bulk',
      operationId: 'UpdateUsers',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateUsersResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Bad request',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Upsert users',
      tags: ['Users'],
    }),
    validator('json', Schema.toStandardSchemaV1(UpdateUsersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users',
    describeRoute({
      description: 'Updates certain fields of the user',
      operationId: 'UpdateUsersPartial',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateUsersResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Bad request',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Partially update user',
      tags: ['Users'],
    }),
    validator('json', Schema.toStandardSchemaV1(UpdateUserPartialRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/deactivate',
    describeRoute({
      description: 'Deactivate users in batches',
      operationId: 'DeactivateUsers',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeactivateUsersResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Bad request',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Deactivate users',
      tags: ['Users', 'GDPR', 'Moderation'],
    }),
    validator('json', Schema.toStandardSchemaV1(DeactivateUsersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/delete',
    describeRoute({
      description: 'Deletes users and optionally all their belongings asynchronously.',
      operationId: 'DeleteUsers',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteUsersResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Bad request',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Delete Users',
      tags: ['Users', 'GDPR', 'Moderation'],
    }),
    validator('json', Schema.toStandardSchemaV1(DeleteUsersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/reactivate',
    describeRoute({
      description: 'Reactivate users in batches',
      operationId: 'ReactivateUsers',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReactivateUsersResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Bad request',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Reactivate users',
      tags: ['Users', 'GDPR', 'Moderation'],
    }),
    validator('json', Schema.toStandardSchemaV1(ReactivateUsersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/restore',
    describeRoute({
      description: 'Restore soft deleted users',
      operationId: 'RestoreUsers',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Bad request',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Restore users',
      tags: ['Users'],
    }),
    validator('json', Schema.toStandardSchemaV1(RestoreUsersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id',
    describeRoute({
      description:
        "Deletes user and optionally all their belongings. The Endpoint is deprecated, please use 'Delete Users' endpoint instead",
      operationId: 'DeleteUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteUserResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Bad request',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Delete user',
      tags: ['Users', 'GDPR', 'Moderation'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/deactivate',
    describeRoute({
      description: 'Deactivates user with possibility to activate it back',
      operationId: 'DeactivateUser',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeactivateUserResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Bad request',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Deactivate user',
      tags: ['Users', 'GDPR', 'Moderation'],
    }),
    validator('json', Schema.toStandardSchemaV1(DeactivateUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/event',
    describeRoute({
      description: 'Sends a custom event to a user',
      operationId: 'SendUserCustomEvent',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Bad request',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Send user event',
      tags: ['Events'],
    }),
    validator('json', Schema.toStandardSchemaV1(SendUserCustomEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/export',
    describeRoute({
      description:
        "Exports the user's profile, reactions and messages. Raises an error if a user has more than 10k messages or reactions",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExportUserResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Bad request',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Export user',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/reactivate',
    describeRoute({
      description: "Activates user who's been deactivated previously",
      operationId: 'ReactivateUser',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReactivateUserResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Bad request',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Reactivate user',
      tags: ['Users', 'GDPR', 'Moderation'],
    }),
    validator('json', Schema.toStandardSchemaV1(ReactivateUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
