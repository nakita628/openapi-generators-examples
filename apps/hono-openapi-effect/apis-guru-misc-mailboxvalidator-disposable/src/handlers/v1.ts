import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const v1Handler = new Hono().get(
  '/v1/email/disposable',
  describeRoute({
    description:
      'The Disposable Email Checker API does checking on a single email address and returns if it is from a disposable email provider in either JSON or XML format.',
    responses: {
      '200': {
        content: {
          'application/json; charset=utf-8': {
            examples: {
              '0': {
                value:
                  '{"email_address":"","is_disposable":"","credits_available":"","error_code":"","error_message":""}',
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
          },
        },
        description: 'disposable email checker response',
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
        email: Schema.String,
        key: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
