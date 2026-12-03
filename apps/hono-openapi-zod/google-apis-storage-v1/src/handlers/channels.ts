import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { ChannelSchema } from '../components'

export const channelsHandler = new Hono().post(
  '/channels/stop',
  describeRoute({
    description: 'Stop watching resources through this channel',
    operationId: 'storage.channels.stop',
    responses: { '200': { description: 'Successful response' } },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
        Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
        Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
        Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
        Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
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
      uploadType: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  ),
  validator('json', ChannelSchema),
  (c) => { throw new Error('Not implemented') },
)
