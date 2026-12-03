import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const v1Handler = new Hono()
  .get(
    '/v1/verification/result',
    describeRoute({
      description: 'Verify that an OTP sent by the Send SMS Verification API is valid.',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: { '0': { value: '{"result":"","error":""}' } },
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Get verification response',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tran_id: Schema.String,
          key: Schema.String,
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          otp: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/verification/send',
    describeRoute({
      description:
        'Send an SMS with verification code and a custom message for authentication purpose.',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: { '0': { value: '{"tran_id":"","credits_remaining":"0","error":""}' } },
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'send verification response',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country_code: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          tel: Schema.String,
          key: Schema.String,
          mesg: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
