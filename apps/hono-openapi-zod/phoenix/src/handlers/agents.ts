import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'text/plain': { schema: resolver(z.string()) } },
        description: 'Bad Request',
      },
      '401': {
        content: { 'text/plain': { schema: resolver(z.string()) } },
        description: 'Unauthorized',
      },
      '403': {
        content: { 'text/plain': { schema: resolver(z.string()) } },
        description: 'Forbidden',
      },
      '404': {
        content: { 'text/plain': { schema: resolver(z.string()) } },
        description: 'Not Found',
      },
      '422': {
        description: 'Validation Error',
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
      },
      '507': {
        content: { 'text/plain': { schema: resolver(z.string()) } },
        description: 'Insufficient Storage',
      },
    },
  }),
  validator('param', z.object({ session_id: z.string() })),
  validator('json', LegacyChatRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
