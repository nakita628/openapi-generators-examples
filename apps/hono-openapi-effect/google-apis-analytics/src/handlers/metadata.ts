import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ColumnsSchema } from '../components'

export const metadataHandler = new Hono().get(
  '/metadata/:reportType/columns',
  describeRoute({
    description: 'Lists all columns for a report type',
    operationId: 'analytics.metadata.columns.list',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ColumnsSchema)) },
        },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/analytics'],
        Oauth2c: ['https://www.googleapis.com/auth/analytics'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
        Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
        Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
      },
    ],
    tags: ['metadata'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ reportType: Schema.String }))),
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
