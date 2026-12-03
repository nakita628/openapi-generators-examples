import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { UserinfoSchema } from '../components'

export const userinfoHandler = new Hono().get(
  '/userinfo/v2/me',
  describeRoute({
    operationId: 'oauth2.userinfo.v2.me.get',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserinfoSchema)) },
        },
        description: 'Successful response',
      },
    },
    security: [
      { Oauth2: ['openid'], Oauth2c: ['openid'] },
      {
        Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
        Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/userinfo.profile'],
        Oauth2c: ['https://www.googleapis.com/auth/userinfo.profile'],
      },
    ],
    tags: ['userinfo'],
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
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
