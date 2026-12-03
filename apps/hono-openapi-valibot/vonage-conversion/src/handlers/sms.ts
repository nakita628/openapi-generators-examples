import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const smsHandler = new Hono().post(
  '/sms',
  describeRoute({
    description:
      'Send a Conversion API request with information about the SMS message identified by `message-id`. Nexmo uses your conversion data and internal information about `message-id` to help improve our routing of messages in the future.',
    operationId: 'smsConversion',
    responses: {
      '200': { description: 'OK' },
      '401': { description: 'Wrong credentials' },
      '402': { description: 'Conversion has not been enabled for your account' },
      '420': { description: 'Invalid parameters' },
      '423': { description: 'Invalid parameters' },
    },
    summary: 'Tell Nexmo if your SMS message was successful',
    tags: ['SMS Conversion'],
  }),
  validator(
    'query',
    v.object({
      'message-id': v.string(),
      delivered: v.union([v.literal(true), v.literal(false), v.literal(0), v.literal(1)]),
      timestamp: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
