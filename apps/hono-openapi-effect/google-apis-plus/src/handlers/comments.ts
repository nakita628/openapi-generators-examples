import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { CommentSchema } from '../components'

export const commentsHandler = new Hono().get(
  '/comments/:commentId',
  describeRoute({
    description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
    operationId: 'plus.comments.get',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommentSchema)) },
        },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/plus.login'],
        Oauth2c: ['https://www.googleapis.com/auth/plus.login'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/plus.me'],
        Oauth2c: ['https://www.googleapis.com/auth/plus.me'],
      },
    ],
    tags: ['comments'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ commentId: Schema.String }))),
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
