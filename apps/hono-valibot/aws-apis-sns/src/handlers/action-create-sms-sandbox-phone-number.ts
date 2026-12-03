import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionCreateSmsSandboxPhoneNumberHandler = new Hono()
  .get(
    '/#Action=CreateSMSSandboxPhoneNumber',
    sValidator(
      'query',
      v.object({
        PhoneNumber: v.pipe(v.string(), v.regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/), v.maxCodePoints(20)),
        LanguageCode: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Supported language code for sending OTP message'),
          ),
        ),
        Action: v.literal('CreateSMSSandboxPhoneNumber'),
        Version: v.literal('2010-03-31'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateSMSSandboxPhoneNumber',
    sValidator(
      'query',
      v.object({
        Action: v.literal('CreateSMSSandboxPhoneNumber'),
        Version: v.literal('2010-03-31'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
