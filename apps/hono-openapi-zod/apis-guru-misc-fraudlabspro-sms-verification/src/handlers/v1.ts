import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              schema: resolver(z.string()),
            },
          },
          description: 'Get verification response',
        },
      },
    }),
    validator(
      'query',
      z.object({
        tran_id: z.string(),
        key: z.string(),
        format: z.enum(['json', 'xml']).exactOptional(),
        otp: z.string(),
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
              schema: resolver(z.string()),
            },
          },
          description: 'send verification response',
        },
      },
    }),
    validator(
      'query',
      z.object({
        country_code: z.string().exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
        tel: z.string(),
        key: z.string(),
        mesg: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
