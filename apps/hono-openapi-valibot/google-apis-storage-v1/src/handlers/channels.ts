import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        uploadType: v.string(),
        userIp: v.string(),
      }),
    ),
  ),
  validator('json', ChannelSchema),
  (c) => { throw new Error('Not implemented') },
)
