import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              schema: resolver(type('string')),
            },
          },
          description: 'Get verification response',
        },
      },
    }),
    validator(
      'query',
      type({ tran_id: 'string', key: 'string', 'format?': "'json' | 'xml'", otp: 'string' }),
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
              schema: resolver(type('string')),
            },
          },
          description: 'send verification response',
        },
      },
    }),
    validator(
      'query',
      type({
        'country_code?': 'string',
        'format?': "'json' | 'xml'",
        tel: 'string',
        key: 'string',
        'mesg?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
