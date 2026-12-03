import { Effect, Schema } from 'effect'

export const ErrorFieldSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    }),
  ),
  path: Schema.String.annotate({
    description:
      "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
  }),
  pathRelated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'JSONPath referring to a field containing an error, which is referenced by `path`',
    }),
  ),
}).annotate({ identifier: 'ErrorField' })

export type ErrorField = Schema.Schema.Type<typeof ErrorFieldSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: Schema.optionalKey(
    Schema.Array(ErrorFieldSchema).annotate({
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable, English description of the error' }),
  ),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorLimitSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: Schema.optionalKey(
    Schema.Array(ErrorFieldSchema).annotate({
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable, English description of the error' }),
  ),
  retryAfterSec: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of seconds to wait before attempting a similar request',
  }),
}).annotate({ identifier: 'ErrorLimit' })

export type ErrorLimit = Schema.Schema.Type<typeof ErrorLimitSchema>

export const PasswordErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
      'PW_BLACK_LIST',
      'PW_TOO_SHORT',
      'PW_TOO_LONG',
      'PW_MISSING_UC',
      'PW_MISSING_NUM',
      'PW_RECENTLY_USED',
      'PW_NOT_UNIQUE',
    ]).annotate({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable, English description of the error' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: "Response type, always 'error'" }),
  ),
}).annotate({ identifier: 'PasswordError' })

export type PasswordError = Schema.Schema.Type<typeof PasswordErrorSchema>

export const SecretSchema = Schema.Struct({
  secret: Schema.optionalKey(
    Schema.String.annotate({
      description: "The secret value used to set a subaccount's password",
      jsonSchemaExamples: ['P@55w0rd+'],
    }),
  ),
}).annotate({ identifier: 'Secret' })

export type Secret = Schema.Schema.Type<typeof SecretSchema>

export const ShopperSchema = Schema.Struct({
  customerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier for the Customer record associated with this Shopper record. This is an alternate identifier that some systems use to identify an individual shopper record',
    }),
  ),
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  externalId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  marketId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
  nameFirst: Schema.String,
  nameLast: Schema.String,
  shopperId: Schema.String,
}).annotate({ identifier: 'Shopper' })

export type Shopper = Schema.Schema.Type<typeof ShopperSchema>

export const ShopperIdSchema = Schema.Struct({
  customerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier for the Customer record associated with this Shopper record. This is an alternate identifier that some systems use to identify an individual shopper record',
    }),
  ),
  shopperId: Schema.String,
}).annotate({ identifier: 'ShopperId' })

export type ShopperId = Schema.Schema.Type<typeof ShopperIdSchema>

export const ShopperStatusSchema = Schema.Struct({
  billingState: Schema.optionalKey(
    Schema.Literals(['ABANDONED', 'INACTIVE', 'ACTIVE']).annotate({
      description:
        'Indicates the billing state of the Shopper.<br />ABANDONED: The shopper has not been billed in at least 10 years and has no active subscriptions.<br />INACTIVE: The shopper has been billed within the last 10 years but has no active subscriptions.<br />ACTIVE: The shopper has at least one active subscription.',
    }),
  ),
}).annotate({ identifier: 'ShopperStatus' })

export type ShopperStatus = Schema.Schema.Type<typeof ShopperStatusSchema>

export const ShopperUpdateSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  externalId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  marketId: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  nameFirst: Schema.optionalKey(Schema.String),
  nameLast: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ShopperUpdate' })

export type ShopperUpdate = Schema.Schema.Type<typeof ShopperUpdateSchema>

export const SubaccountCreateSchema = Schema.Struct({
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  externalId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  marketId: Schema.Literals([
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
  ]).pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
  nameFirst: Schema.String,
  nameLast: Schema.String,
  password: Schema.String,
}).annotate({ identifier: 'SubaccountCreate' })

export type SubaccountCreate = Schema.Schema.Type<typeof SubaccountCreateSchema>
