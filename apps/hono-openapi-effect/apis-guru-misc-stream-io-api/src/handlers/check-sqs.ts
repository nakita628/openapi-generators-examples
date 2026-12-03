import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { APIErrorSchema, CheckSQSRequestSchema, CheckSQSResponseSchema } from '../components'

export const checkSqsHandler = new Hono().post(
  '/check_sqs',
  describeRoute({
    description: 'Validates Amazon SQS credentials',
    operationId: 'CheckSQS',
    responses: {
      '201': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CheckSQSResponseSchema)),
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
    summary: 'Check SQS',
    tags: ['Settings', 'Testing'],
  }),
  validator('json', Schema.toStandardSchemaV1(CheckSQSRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
