import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator(
      'query',
      v.object({
        to: v.string(),
        message: v.optional(v.string()),
        base64_message: v.optional(v.string()),
      }),
    ),
    validator('header', v.partial(v.object({ authorization: v.string() }))),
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
    validator('header', v.partial(v.object({ authorization: v.string() }))),
    validator('json', TwilioMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
