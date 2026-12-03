import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  APIErrorSchema,
  CreateCommandRequestSchema,
  CreateCommandResponseSchema,
  DeleteCommandResponseSchema,
  GetCommandResponseSchema,
  ListCommandsResponseSchema,
  UpdateCommandRequestSchema,
  UpdateCommandResponseSchema,
} from '../components'

export const commandsHandler = new Hono()
  .get(
    '/commands',
    describeRoute({
      description: 'Returns all custom commands',
      operationId: 'ListCommands',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListCommandsResponseSchema)),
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
      summary: 'List commands',
      tags: ['Custom commands'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/commands',
    describeRoute({
      description: 'Creates custom chat command',
      operationId: 'CreateCommand',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateCommandResponseSchema)),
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
      summary: 'Create command',
      tags: ['Custom commands'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateCommandRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/commands/:name',
    describeRoute({
      description: 'Returns custom command by its name',
      operationId: 'GetCommand',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetCommandResponseSchema)),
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
      summary: 'Get command',
      tags: ['Custom commands'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/commands/:name',
    describeRoute({
      description: 'Updates custom chat command',
      operationId: 'UpdateCommand',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateCommandResponseSchema)),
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
      summary: 'Update command',
      tags: ['Custom commands'],
    }),
    validator('json', Schema.toStandardSchemaV1(UpdateCommandRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/commands/:name',
    describeRoute({
      description: 'Deletes custom chat command',
      operationId: 'DeleteCommand',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteCommandResponseSchema)),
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
      summary: 'Delete command',
      tags: ['Custom commands'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
