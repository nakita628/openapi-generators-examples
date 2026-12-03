import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ChannelSchema)),
  (c) => { throw new Error('Not implemented') },
)
