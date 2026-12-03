import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  DecodeIntegrityTokenRequestSchema,
  DecodeIntegrityTokenResponseSchema,
} from '../components'

export const v1Handler = new Hono().post(
  '/v1/:packageName:decodeIntegrityToken',
  describeRoute({
    description: 'Decodes the integrity token and returns the token payload.',
    operationId: 'playintegrity.decodeIntegrityToken',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DecodeIntegrityTokenResponseSchema)),
          },
        },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/playintegrity'],
        Oauth2c: ['https://www.googleapis.com/auth/playintegrity'],
      },
    ],
    tags: ['v1'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ packageName: Schema.String }))),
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
  validator('json', Schema.toStandardSchemaV1(DecodeIntegrityTokenRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
