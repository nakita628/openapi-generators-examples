import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    z.object({
      'message-id': z.string(),
      delivered: z.union([z.literal(true), z.literal(false), z.literal(0), z.literal(1)]),
      timestamp: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
