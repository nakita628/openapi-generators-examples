import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const v1Handler = new Hono().get(
  '/v1/validation/single',
  describeRoute({
    description:
      'The Single Validation API does validation on a single email address and returns all the validation results in either JSON or XML format.',
    responses: {
      '200': {
        content: {
          'application/json; charset=utf-8': {
            examples: {
              '0': {
                value:
                  '{"email_address":"","domain":"","is_free":"","is_syntax":"","is_domain":"","is_smtp":"","is_verified":"","is_server_down":"","is_greylisted":"","is_disposable":"","is_suppressed":"","is_role":"","is_high_risk":"","is_catchall":"","mailboxvalidator_score":"","time_taken":0,"status":"","credits_available":"","error_code":"100","error_message":"Missing parameter."}',
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
          },
        },
        description: 'single email validation response',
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
