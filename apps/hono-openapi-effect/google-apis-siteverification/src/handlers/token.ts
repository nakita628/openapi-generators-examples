import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  SiteVerificationWebResourceGettokenRequestSchema,
  SiteVerificationWebResourceGettokenResponseSchema,
} from '../components'

export const tokenHandler = new Hono().post(
  '/token',
  describeRoute({
    description: 'Get a verification token for placing on a website or domain.',
    operationId: 'siteVerification.webResource.getToken',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(SiteVerificationWebResourceGettokenResponseSchema),
            ),
          },
        },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/siteverification'],
        Oauth2c: ['https://www.googleapis.com/auth/siteverification'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/siteverification.verify_only'],
        Oauth2c: ['https://www.googleapis.com/auth/siteverification.verify_only'],
      },
    ],
    tags: ['webResource'],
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
  validator('json', Schema.toStandardSchemaV1(SiteVerificationWebResourceGettokenRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
