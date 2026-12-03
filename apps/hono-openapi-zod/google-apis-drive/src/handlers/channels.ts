import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { ChannelSchema } from '../components'

export const channelsHandler = new Hono().post(
  '/channels/stop',
  describeRoute({
    description: 'Stop watching resources through this channel',
    operationId: 'drive.channels.stop',
    responses: { '200': { description: 'Successful response' } },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/drive'],
        Oauth2c: ['https://www.googleapis.com/auth/drive'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/drive.appdata'],
        Oauth2c: ['https://www.googleapis.com/auth/drive.appdata'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/drive.file'],
        Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/drive.metadata'],
        Oauth2c: ['https://www.googleapis.com/auth/drive.metadata'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
        Oauth2c: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/drive.photos.readonly'],
        Oauth2c: ['https://www.googleapis.com/auth/drive.photos.readonly'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
        Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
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
