import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionCreateSmsSandboxPhoneNumberHandler = new Hono()
  .get(
    '/#Action=CreateSMSSandboxPhoneNumber',
    sValidator(
      'query',
      z.object({
        PhoneNumber: z
          .string()
          .regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/)
          .max(20),
        LanguageCode: z
          .enum([
            'en-US',
            'en-GB',
            'es-419',
            'es-ES',
            'de-DE',
            'fr-CA',
            'fr-FR',
            'it-IT',
            'ja-JP',
            'pt-BR',
            'kr-KR',
            'zh-CN',
            'zh-TW',
          ])
          .meta({ description: 'Supported language code for sending OTP message' })
          .exactOptional(),
        Action: z.literal('CreateSMSSandboxPhoneNumber'),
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
    '/#Action=CreateSMSSandboxPhoneNumber',
    sValidator(
      'query',
      z.object({
        Action: z.literal('CreateSMSSandboxPhoneNumber'),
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
