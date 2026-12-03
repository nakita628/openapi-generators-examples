import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { APIErrorSchema, SMSVerifyResponseSchema } from '../components'

export const smsVerifyHandler = new Hono().post(
  '/sms-verify',
  describeRoute({
    deprecated: false,
    description: 'Send a unique security code to any mobile device via SMS',
    operationId: 'SMSVerify',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(SMSVerifyResponseSchema) } },
        description: '',
        headers: {},
      },
      '400': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'SMS Verify',
    tags: ['Telephony'],
  }),
  validator(
    'form',
    z.object({
      'code-length': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(5)
        .meta({
          description:
            'The number of digits to use in the security code (must be between 4 and 12)',
        })
        .exactOptional(),
      'country-code': z
        .string()
        .meta({
          description:
            'ISO 2-letter country code, assume numbers are based in this country. <br>If not set numbers are assumed to be in international format (with or without the leading + sign)',
        })
        .exactOptional(),
      'language-code': z
        .string()
        .default('en')
        .meta({
          description:
            'The language to send the verification code in, available languages are: <ul> <li>de - German</li> <li>en - English</li> <li>es - Spanish</li> <li>fr - French</li> <li>it - Italian</li> <li>pt - Portuguese</li> <li>ru - Russian</li> </ul>',
        })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .meta({
          description:
            'Limit the total number of SMS allowed to the supplied phone number, if the limit is reached within the TTL then error code 14 will be returned',
        })
        .exactOptional(),
      'limit-ttl': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({
          description:
            "Set the TTL in number of days that the 'limit' option will remember a phone number (the default is 1 day and the maximum is 365 days)",
        })
        .exactOptional(),
      number: z.string().meta({ description: 'The phone number to send a verification code to' }),
      'security-code': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'Pass in your own security code. This is useful if you have implemented TOTP or similar 2FA methods. If not set then we will generate a secure random code',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
