import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionCreateSmsSandboxPhoneNumberHandler = new Hono()
  .get(
    '/#Action=CreateSMSSandboxPhoneNumber',
    sValidator(
      'query',
      type({
        PhoneNumber: type('string')
          .and(/^(\+[0-9]{8,}|[0-9]{0,9})$/)
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'LanguageCode?': type(
          "'en-US' | 'en-GB' | 'es-419' | 'es-ES' | 'de-DE' | 'fr-CA' | 'fr-FR' | 'it-IT' | 'ja-JP' | 'pt-BR' | 'kr-KR' | 'zh-CN' | 'zh-TW'",
        ).describe('Supported language code for sending OTP message'),
        Action: "'CreateSMSSandboxPhoneNumber'",
        Version: "'2010-03-31'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateSMSSandboxPhoneNumber',
    sValidator('query', type({ Action: "'CreateSMSSandboxPhoneNumber'", Version: "'2010-03-31'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
