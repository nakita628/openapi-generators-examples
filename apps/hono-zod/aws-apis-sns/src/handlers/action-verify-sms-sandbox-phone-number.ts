import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionVerifySmsSandboxPhoneNumberHandler = new Hono()
  .get(
    '/#Action=VerifySMSSandboxPhoneNumber',
    sValidator(
      'query',
      z.object({
        PhoneNumber: z
          .string()
          .regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/)
          .max(20),
        OneTimePassword: z
          .string()
          .regex(/^[0-9]+$/)
          .min(5)
          .max(8)
          .meta({
            description:
              'String of Origination/Destination address including phone numbers and email addresses',
          }),
        Action: z.literal('VerifySMSSandboxPhoneNumber'),
        Version: z.literal('2010-03-31'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=VerifySMSSandboxPhoneNumber',
    sValidator(
      'query',
      z.object({
        Action: z.literal('VerifySMSSandboxPhoneNumber'),
        Version: z.literal('2010-03-31'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
