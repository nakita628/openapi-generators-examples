import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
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
        uploadType: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ChannelSchema)),
  (c) => { throw new Error('Not implemented') },
)
