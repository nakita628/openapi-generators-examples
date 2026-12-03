import { t } from 'elysia'

export const ErrorFieldSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  message: t.Optional(
    t.String({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    }),
  ),
  path: t.String({
    description:
      "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
  }),
  pathRelated: t.Optional(
    t.String({
      description:
        'JSONPath referring to a field containing an error, which is referenced by `path`',
    }),
  ),
})

export const ErrorSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: t.Optional(
    t.Array(ErrorFieldSchema, {
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: t.Optional(
    t.String({ description: 'Human-readable, English description of the error' }),
  ),
})

export const ErrorLimitSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: t.Optional(
    t.Array(ErrorFieldSchema, {
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: t.Optional(
    t.String({ description: 'Human-readable, English description of the error' }),
  ),
  retryAfterSec: t.Integer({
    format: 'integer-positive',
    maximum: 9007199254740991,
    description: 'Number of seconds to wait before attempting a similar request',
  }),
})

export const PasswordErrorSchema = t.Object({
  code: t.Optional(
    t.UnionEnum(
      [
        'PW_BLACK_LIST',
        'PW_TOO_SHORT',
        'PW_TOO_LONG',
        'PW_MISSING_UC',
        'PW_MISSING_NUM',
        'PW_RECENTLY_USED',
        'PW_NOT_UNIQUE',
      ],
      {
        description:
          'Short identifier for the error, suitable for indicating the specific error within client code',
        default: undefined,
      },
    ),
  ),
  message: t.Optional(
    t.String({ description: 'Human-readable, English description of the error' }),
  ),
  type: t.Optional(t.String({ description: "Response type, always 'error'" })),
})

export const SecretSchema = t.Object({
  secret: t.Optional(
    t.String({
      example: 'P@55w0rd+',
      description: "The secret value used to set a subaccount's password",
    }),
  ),
})

export const ShopperSchema = t.Object({
  customerId: t.Optional(
    t.String({
      description:
        'Identifier for the Customer record associated with this Shopper record. This is an alternate identifier that some systems use to identify an individual shopper record',
    }),
  ),
  email: t.String({ format: 'email' }),
  externalId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  marketId: t.String({ default: 'en-US' }),
  nameFirst: t.String(),
  nameLast: t.String(),
  shopperId: t.String(),
})

export const ShopperIdSchema = t.Object({
  customerId: t.Optional(
    t.String({
      description:
        'Identifier for the Customer record associated with this Shopper record. This is an alternate identifier that some systems use to identify an individual shopper record',
    }),
  ),
  shopperId: t.String(),
})

export const ShopperStatusSchema = t.Object({
  billingState: t.Optional(
    t.UnionEnum(['ABANDONED', 'INACTIVE', 'ACTIVE'], {
      description:
        'Indicates the billing state of the Shopper.<br />ABANDONED: The shopper has not been billed in at least 10 years and has no active subscriptions.<br />INACTIVE: The shopper has been billed within the last 10 years but has no active subscriptions.<br />ACTIVE: The shopper has at least one active subscription.',
      default: undefined,
    }),
  ),
})

export const ShopperUpdateSchema = t.Object({
  email: t.Optional(t.String({ format: 'email' })),
  externalId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  marketId: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  nameFirst: t.Optional(t.String()),
  nameLast: t.Optional(t.String()),
})

export const SubaccountCreateSchema = t.Object({
  email: t.String({ format: 'email' }),
  externalId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  marketId: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: 'en-US' },
    ),
  ),
  nameFirst: t.String(),
  nameLast: t.String(),
  password: t.String(),
})
