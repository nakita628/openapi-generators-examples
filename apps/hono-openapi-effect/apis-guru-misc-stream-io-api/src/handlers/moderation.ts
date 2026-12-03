import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  APIErrorSchema,
  BanRequestSchema,
  FlagRequestSchema,
  FlagResponseSchema,
  MuteChannelRequestSchema,
  MuteChannelResponseSchema,
  MuteUserRequestSchema,
  MuteUserResponseSchema,
  QueryMessageFlagsResponseSchema,
  ResponseSchema,
  UnmuteChannelRequestSchema,
  UnmuteResponseSchema,
  UnmuteUserRequestSchema,
} from '../components'

export const moderationHandler = new Hono()
  .post(
    '/moderation/ban',
    describeRoute({
      description: 'Restricts user activity either in specific channel or globally',
      operationId: 'Ban',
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
      summary: 'Ban user',
      tags: ['Users', 'Moderation'],
    }),
    validator('json', Schema.toStandardSchemaV1(BanRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/ban',
    describeRoute({
      description: 'Removes previously applied ban',
      operationId: 'Unban',
      responses: {
        '200': {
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
      summary: 'Unban user',
      tags: ['Users', 'Moderation'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/flag',
    describeRoute({
      description: 'Reports message or user for review by moderators',
      operationId: 'Flag',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FlagResponseSchema)) },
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
      summary: 'Flag',
      tags: ['Moderation', 'Messages', 'Users'],
    }),
    validator('json', Schema.toStandardSchemaV1(FlagRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/flags/message',
    describeRoute({
      description: 'Find and filter message flags',
      operationId: 'QueryMessageFlags',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QueryMessageFlagsResponseSchema)),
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
      summary: 'Query Message Flags',
      tags: ['Messages', 'Moderation'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/mute',
    describeRoute({
      description: 'Mutes one or several users',
      operationId: 'MuteUser',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MuteUserResponseSchema)),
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
      summary: 'Mute user',
      tags: ['Users', 'Moderation'],
    }),
    validator('json', Schema.toStandardSchemaV1(MuteUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/mute/channel',
    describeRoute({
      description: 'Mutes channel for user',
      operationId: 'MuteChannel',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MuteChannelResponseSchema)),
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
      summary: 'Mute channel',
      tags: ['Channels'],
    }),
    validator('json', Schema.toStandardSchemaV1(MuteChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/unflag',
    describeRoute({
      description: 'Removes previously created user or message flag',
      operationId: 'Unflag',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FlagResponseSchema)) },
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
      summary: 'Unflag',
      tags: ['Moderation', 'Messages', 'Users'],
    }),
    validator('json', Schema.toStandardSchemaV1(FlagRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/unmute',
    describeRoute({
      description: 'Unmutes previously muted user',
      operationId: 'UnmuteUser',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnmuteResponseSchema)),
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
      summary: 'Unmute user',
      tags: ['Users', 'Moderation'],
    }),
    validator('json', Schema.toStandardSchemaV1(UnmuteUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/unmute/channel',
    describeRoute({
      description: 'Unmutes channel for user',
      operationId: 'UnmuteChannel',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnmuteResponseSchema)),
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
      summary: 'Unmute channel',
      tags: ['Channels'],
    }),
    validator('json', Schema.toStandardSchemaV1(UnmuteChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
