import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const moderationHandler = new Hono()
  .post(
    '/moderation/ban',
    describeRoute({
      description: 'Restricts user activity either in specific channel or globally',
      operationId: 'Ban',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ResponseSchema)) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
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
    validator('json', toStandardSchemaV1(BanRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/ban',
    describeRoute({
      description: 'Removes previously applied ban',
      operationId: 'Unban',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ResponseSchema)) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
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
            'application/json': { schema: resolver(toStandardSchemaV1(FlagResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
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
    validator('json', toStandardSchemaV1(FlagRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(QueryMessageFlagsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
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
            'application/json': { schema: resolver(toStandardSchemaV1(MuteUserResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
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
    validator('json', toStandardSchemaV1(MuteUserRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(MuteChannelResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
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
    validator('json', toStandardSchemaV1(MuteChannelRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(FlagResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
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
    validator('json', toStandardSchemaV1(FlagRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(UnmuteResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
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
    validator('json', toStandardSchemaV1(UnmuteUserRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(UnmuteResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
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
    validator('json', toStandardSchemaV1(UnmuteChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
