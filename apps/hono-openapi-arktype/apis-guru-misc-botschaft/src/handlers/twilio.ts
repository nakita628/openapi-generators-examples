import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { HTTPValidationErrorSchema, TwilioMessageRequestSchema } from '../components'

export const twilioHandler = new Hono()
  .get(
    '/twilio',
    describeRoute({
      operationId: 'twilio_message_get_twilio_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Twilio Message Get',
      tags: ['twilio'],
    }),
    validator('query', type({ to: 'string', 'message?': 'string', 'base64_message?': 'string' })),
    validator('header', type({ 'authorization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/twilio',
    describeRoute({
      operationId: 'twilio_message_post_twilio_post',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Twilio Message Post',
      tags: ['twilio'],
    }),
    validator('header', type({ 'authorization?': 'string' })),
    validator('json', TwilioMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
