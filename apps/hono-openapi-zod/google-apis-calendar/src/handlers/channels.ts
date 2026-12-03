import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { ChannelSchema } from '../components'

export const channelsHandler = new Hono().post(
  '/channels/stop',
  describeRoute({
    description: 'Stop watching resources through this channel',
    operationId: 'calendar.channels.stop',
    responses: { '200': { description: 'Successful response' } },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/calendar'],
        Oauth2c: ['https://www.googleapis.com/auth/calendar'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/calendar.events'],
        Oauth2c: ['https://www.googleapis.com/auth/calendar.events'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/calendar.events.readonly'],
        Oauth2c: ['https://www.googleapis.com/auth/calendar.events.readonly'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/calendar.readonly'],
        Oauth2c: ['https://www.googleapis.com/auth/calendar.readonly'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/calendar.settings.readonly'],
        Oauth2c: ['https://www.googleapis.com/auth/calendar.settings.readonly'],
      },
    ],
    tags: ['channels'],
  }),
  validator(
    'query',
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  ),
  validator('json', ChannelSchema),
  (c) => { throw new Error('Not implemented') },
)
