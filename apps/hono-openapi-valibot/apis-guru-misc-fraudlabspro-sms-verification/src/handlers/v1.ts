import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              schema: resolver(v.string()),
            },
          },
          description: 'Get verification response',
        },
      },
    }),
    validator(
      'query',
      v.object({
        tran_id: v.string(),
        key: v.string(),
        format: v.optional(v.picklist(['json', 'xml'])),
        otp: v.string(),
      }),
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
              schema: resolver(v.string()),
            },
          },
          description: 'send verification response',
        },
      },
    }),
    validator(
      'query',
      v.object({
        country_code: v.optional(v.string()),
        format: v.optional(v.picklist(['json', 'xml'])),
        tel: v.string(),
        key: v.string(),
        mesg: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
