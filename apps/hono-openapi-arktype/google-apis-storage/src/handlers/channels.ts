import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
    }),
  ),
  validator('json', ChannelSchema),
  (c) => { throw new Error('Not implemented') },
)
