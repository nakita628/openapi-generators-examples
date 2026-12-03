import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { GoogleBytestreamMediaSchema } from '../components'

export const mediaHandler = new Hono().post(
  '/media/:resourceName',
  describeRoute({
    description:
      'Uploads media. Upload is supported on the URI `/upload/media/{resource_name=**}?upload_type=media.` **Note**: Upload requests will not be successful without including `upload_type=media` query string.',
    operationId: 'displayvideo.media.upload',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GoogleBytestreamMediaSchema)),
          },
        },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/display-video'],
        Oauth2c: ['https://www.googleapis.com/auth/display-video'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
        Oauth2c: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
      },
    ],
    tags: ['media'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ resourceName: Schema.String }))),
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
  (c) => { throw new Error('Not implemented') },
)
