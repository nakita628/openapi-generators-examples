import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorResponseSchema, SendRequestSchema } from '../components'

export const sendHandler = new Hono().post(
  '/send',
  describeRoute({
    operationId: 'send',
    responses: {
      '200': { description: 'successful operation' },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
        },
        description: 'Invalid input',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
        },
        description: 'Bad credentials',
      },
    },
    summary: 'Send an email',
    tags: ['send'],
  }),
  validator('json', Schema.toStandardSchemaV1(SendRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
