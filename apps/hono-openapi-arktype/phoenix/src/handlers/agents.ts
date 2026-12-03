import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'text/plain': { schema: resolver(type('string')) } },
        description: 'Bad Request',
      },
      '401': {
        content: { 'text/plain': { schema: resolver(type('string')) } },
        description: 'Unauthorized',
      },
      '403': {
        content: { 'text/plain': { schema: resolver(type('string')) } },
        description: 'Forbidden',
      },
      '404': {
        content: { 'text/plain': { schema: resolver(type('string')) } },
        description: 'Not Found',
      },
      '422': {
        description: 'Validation Error',
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
      },
      '507': {
        content: { 'text/plain': { schema: resolver(type('string')) } },
        description: 'Insufficient Storage',
      },
    },
  }),
  validator('param', type({ session_id: 'string' })),
  validator('json', LegacyChatRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
