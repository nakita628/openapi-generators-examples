import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { InitializeCustomerRequestSchema, OperationSchema } from '../components'

export const v1InitializeCustomerHandler = new Hono().post(
  '/v1:initializeCustomer',
  describeRoute({
    description:
      'Enables `third party` support in Google Cloud Search. **Note:** This API requires an admin account to execute.',
    operationId: 'cloudsearch.initializeCustomer',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
        },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
        Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings'],
        Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
        Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
      },
    ],
    tags: ['v1'],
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
  validator('json', Schema.toStandardSchemaV1(InitializeCustomerRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
