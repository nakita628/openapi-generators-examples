import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorFieldSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'message?': type('string').describe(
    'Human-readable, English description of the problem with the contents of the field',
  ),
  path: type('string').describe(
    "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
  ),
  'pathRelated?': type('string').describe(
    'JSONPath referring to a field containing an error, which is referenced by `path`',
  ),
})

export type ErrorField = typeof ErrorFieldSchema.infer

export const ErrorSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'fields?': type(ErrorFieldSchema)
    .array()
    .describe('List of the specific fields, and the errors found with their contents'),
  'message?': type('string').describe('Human-readable, English description of the error'),
})

export type Error = typeof ErrorSchema.infer

export const ErrorLimitSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'fields?': type(ErrorFieldSchema)
    .array()
    .describe('List of the specific fields, and the errors found with their contents'),
  'message?': type('string').describe('Human-readable, English description of the error'),
  retryAfterSec: type('number.integer').describe(
    'Number of seconds to wait before attempting a similar request',
  ),
})

export type ErrorLimit = typeof ErrorLimitSchema.infer

export const PasswordErrorSchema = type({
  'code?': type(
    "'PW_BLACK_LIST' | 'PW_TOO_SHORT' | 'PW_TOO_LONG' | 'PW_MISSING_UC' | 'PW_MISSING_NUM' | 'PW_RECENTLY_USED' | 'PW_NOT_UNIQUE'",
  ).describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'message?': type('string').describe('Human-readable, English description of the error'),
  'type?': type('string').describe("Response type, always 'error'"),
})

export type PasswordError = typeof PasswordErrorSchema.infer

export const SecretSchema = type({
  'secret?': type('string').describe("The secret value used to set a subaccount's password"),
})

export type Secret = typeof SecretSchema.infer

export const ShopperSchema = type({
  'customerId?': type('string').describe(
    'Identifier for the Customer record associated with this Shopper record. This is an alternate identifier that some systems use to identify an individual shopper record',
  ),
  email: 'string.email',
  'externalId?': 'number.integer',
  marketId: 'string',
  nameFirst: 'string',
  nameLast: 'string',
  shopperId: 'string',
})

export type Shopper = typeof ShopperSchema.infer

export const ShopperIdSchema = type({
  'customerId?': type('string').describe(
    'Identifier for the Customer record associated with this Shopper record. This is an alternate identifier that some systems use to identify an individual shopper record',
  ),
  shopperId: 'string',
})

export type ShopperId = typeof ShopperIdSchema.infer

export const ShopperStatusSchema = type({
  'billingState?': type("'ABANDONED' | 'INACTIVE' | 'ACTIVE'").describe(
    'Indicates the billing state of the Shopper.<br />ABANDONED: The shopper has not been billed in at least 10 years and has no active subscriptions.<br />INACTIVE: The shopper has been billed within the last 10 years but has no active subscriptions.<br />ACTIVE: The shopper has at least one active subscription.',
  ),
})

export type ShopperStatus = typeof ShopperStatusSchema.infer

export const ShopperUpdateSchema = type({
  'email?': 'string.email',
  'externalId?': 'number.integer',
  'marketId?': type.enumerated(
    'da-DK',
    'de-AT',
    'de-CH',
    'de-DE',
    'el-GR',
    'en-AE',
    'en-AU',
    'en-CA',
    'en-GB',
    'en-HK',
    'en-IE',
    'en-IL',
    'en-IN',
    'en-MY',
    'en-NZ',
    'en-PH',
    'en-PK',
    'en-SG',
    'en-US',
    'en-ZA',
    'es-AR',
    'es-CL',
    'es-CO',
    'es-ES',
    'es-MX',
    'es-PE',
    'es-US',
    'es-VE',
    'fi-FI',
    'fr-BE',
    'fr-CA',
    'fr-CH',
    'fr-FR',
    'hi-IN',
    'id-ID',
    'it-CH',
    'it-IT',
    'ja-JP',
    'ko-KR',
    'mr-IN',
    'nb-NO',
    'nl-BE',
    'nl-NL',
    'pl-PL',
    'pt-BR',
    'pt-PT',
    'ru-RU',
    'sv-SE',
    'ta-IN',
    'th-TH',
    'tr-TR',
    'uk-UA',
    'vi-VN',
    'zh-HK',
    'zh-SG',
    'zh-TW',
  ),
  'nameFirst?': 'string',
  'nameLast?': 'string',
})

export type ShopperUpdate = typeof ShopperUpdateSchema.infer

export const SubaccountCreateSchema = type({
  email: 'string.email',
  'externalId?': 'number.integer',
  'marketId?': type.enumerated(
    'da-DK',
    'de-AT',
    'de-CH',
    'de-DE',
    'el-GR',
    'en-AE',
    'en-AU',
    'en-CA',
    'en-GB',
    'en-HK',
    'en-IE',
    'en-IL',
    'en-IN',
    'en-MY',
    'en-NZ',
    'en-PH',
    'en-PK',
    'en-SG',
    'en-US',
    'en-ZA',
    'es-AR',
    'es-CL',
    'es-CO',
    'es-ES',
    'es-MX',
    'es-PE',
    'es-US',
    'es-VE',
    'fi-FI',
    'fr-BE',
    'fr-CA',
    'fr-CH',
    'fr-FR',
    'hi-IN',
    'id-ID',
    'it-CH',
    'it-IT',
    'ja-JP',
    'ko-KR',
    'mr-IN',
    'nb-NO',
    'nl-BE',
    'nl-NL',
    'pl-PL',
    'pt-BR',
    'pt-PT',
    'ru-RU',
    'sv-SE',
    'ta-IN',
    'th-TH',
    'tr-TR',
    'uk-UA',
    'vi-VN',
    'zh-HK',
    'zh-SG',
    'zh-TW',
  ),
  nameFirst: 'string',
  nameLast: 'string',
  password: 'string',
})

export type SubaccountCreate = typeof SubaccountCreateSchema.infer

export const postV1ShoppersSubaccountHandler = defineHandler({
  json: { '~standard': SubaccountCreateSchema['~standard'] },
  response: { '~standard': ShopperIdSchema['~standard'] },
})

export const getV1ShoppersShopperIdHandler = defineHandler({
  param: { '~standard': type({ shopperId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'customerId'[]"),
    })['~standard'],
  },
  response: { '~standard': ShopperSchema['~standard'] },
})

export const postV1ShoppersShopperIdHandler = defineHandler({
  param: { '~standard': type({ shopperId: 'string' })['~standard'] },
  json: { '~standard': ShopperUpdateSchema['~standard'] },
  response: { '~standard': ShopperIdSchema['~standard'] },
})

export const deleteV1ShoppersShopperIdHandler = defineHandler({
  param: {
    '~standard': type({
      shopperId: type('string').narrow(
        (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
      ),
    })['~standard'],
  },
  query: { '~standard': type({ auditClientIp: 'string' })['~standard'] },
})

export const putV1ShoppersShopperIdFactorsPasswordHandler = defineHandler({
  param: { '~standard': type({ shopperId: 'string' })['~standard'] },
  json: { '~standard': SecretSchema['~standard'] },
  response: { '~standard': ShopperIdSchema['~standard'] },
})

export const getV1ShoppersShopperIdStatusHandler = defineHandler({
  param: {
    '~standard': type({
      shopperId: type('string').narrow(
        (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
      ),
    })['~standard'],
  },
  query: { '~standard': type({ auditClientIp: 'string' })['~standard'] },
  response: { '~standard': ShopperStatusSchema['~standard'] },
})
