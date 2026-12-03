import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const voiceHandler = new Hono().post(
  '/voice',
  describeRoute({
    description:
      'Send a Conversion API request with information about the Call or Text-To-Speech identified by `message-id`. Nexmo uses your conversion data and internal information about `message-id` to help improve our routing of messages in the future.',
    operationId: 'voiceConversion',
    responses: {
      '200': { description: 'OK' },
      '401': { description: 'Wrong credentials' },
      '402': { description: 'Conversion has not been enabled for your account' },
      '420': { description: 'Invalid parameters' },
      '423': { description: 'Invalid parameters' },
    },
    summary: 'Tell Nexmo if your voice call was successful',
    tags: ['Voice Conversion'],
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
