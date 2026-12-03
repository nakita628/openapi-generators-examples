import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { APIErrorSchema, SyncRequestSchema, SyncResponseSchema } from '../components'

export const syncHandler = new Hono().post(
  '/sync',
  describeRoute({
    description: 'Returns all events happened since client disconnect in specified channels',
    operationId: 'Sync',
    responses: {
      '201': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(SyncResponseSchema)) },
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
    summary: 'Sync',
    tags: ['Channels', 'Events'],
  }),
  validator('json', Schema.toStandardSchemaV1(SyncRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
