import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { HTTPValidationErrorSchema, LegacyChatRequestSchema } from '../components'

export const agentsHandler = new Hono().post(
  '/agents/server/sessions/:session_id/chat',
  describeRoute({
    tags: ['chat'],
    summary: 'Run Headless Agent',
    operationId: 'legacyServerAgentChat',
    deprecated: true,
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
      '400': {
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Bad Request',
      },
      '401': {
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Unauthorized',
      },
      '403': {
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Forbidden',
      },
      '404': {
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Not Found',
      },
      '422': {
        description: 'Validation Error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
      },
      '507': {
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Insufficient Storage',
      },
    },
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String }))),
  validator('json', Schema.toStandardSchemaV1(LegacyChatRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
