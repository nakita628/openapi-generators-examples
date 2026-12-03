import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const getemailinfoHandler = new Hono().get(
  '/getemailinfo',
  describeRoute({
    description: 'Get email validation information and other demographics for an email address.',
    operationId: 'getemailinfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  Code: Schema.optionalKey(Schema.String),
                  Credits: Schema.optionalKey(Schema.String),
                  Email: Schema.optionalKey(Schema.String),
                  Geolocation: Schema.optionalKey(Schema.String),
                  Info: Schema.optionalKey(Schema.String),
                  IsDisposable: Schema.optionalKey(Schema.String),
                  IsEducational: Schema.optionalKey(Schema.String),
                  IsGeneric: Schema.optionalKey(Schema.String),
                  IsGovernment: Schema.optionalKey(Schema.String),
                  IsOrganizational: Schema.optionalKey(Schema.String),
                  IsVulgar: Schema.optionalKey(Schema.String),
                  Response: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'Email validation and demographic information',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'email address not valid' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets email validation information for an email address',
    tags: ['Email Address Information'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, email: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
