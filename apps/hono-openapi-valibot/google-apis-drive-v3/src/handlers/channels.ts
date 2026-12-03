import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ChannelSchema } from '../components'

export const channelsHandler = new Hono().post(
  '/channels/stop',
  describeRoute({
    description: 'Stops watching resources through this channel.',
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
    v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
  ),
  validator('json', ChannelSchema),
  (c) => { throw new Error('Not implemented') },
)
