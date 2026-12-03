import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ErrorFieldSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
  message: z
    .string()
    .meta({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description:
        "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
    }),
  pathRelated: z
    .string()
    .meta({
      description:
        'JSONPath referring to a field containing an error, which is referenced by `path`',
    })
    .exactOptional(),
})

export type ErrorField = z.infer<typeof ErrorFieldSchema>

export const ErrorSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
  fields: z
    .array(ErrorFieldSchema)
    .meta({ description: 'List of the specific fields, and the errors found with their contents' })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'Human-readable, English description of the error' })
    .exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const ErrorLimitSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
  fields: z
    .array(ErrorFieldSchema)
    .meta({ description: 'List of the specific fields, and the errors found with their contents' })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'Human-readable, English description of the error' })
    .exactOptional(),
  retryAfterSec: z
    .int()
    .meta({ description: 'Number of seconds to wait before attempting a similar request' }),
})

export type ErrorLimit = z.infer<typeof ErrorLimitSchema>

export const PasswordErrorSchema = z.object({
  code: z
    .enum([
      'PW_BLACK_LIST',
      'PW_TOO_SHORT',
      'PW_TOO_LONG',
      'PW_MISSING_UC',
      'PW_MISSING_NUM',
      'PW_RECENTLY_USED',
      'PW_NOT_UNIQUE',
    ])
    .meta({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'Human-readable, English description of the error' })
    .exactOptional(),
  type: z.string().meta({ description: "Response type, always 'error'" }).exactOptional(),
})

export type PasswordError = z.infer<typeof PasswordErrorSchema>

export const SecretSchema = z.object({
  secret: z
    .string()
    .meta({
      description: "The secret value used to set a subaccount's password",
      examples: ['P@55w0rd+'],
    })
    .exactOptional(),
})

export type Secret = z.infer<typeof SecretSchema>

export const ShopperSchema = z.object({
  customerId: z
    .string()
    .meta({
      description:
        'Identifier for the Customer record associated with this Shopper record. This is an alternate identifier that some systems use to identify an individual shopper record',
    })
    .exactOptional(),
  email: z.email(),
  externalId: z.int().exactOptional(),
  marketId: z.string().default('en-US'),
  nameFirst: z.string(),
  nameLast: z.string(),
  shopperId: z.string(),
})

export type Shopper = z.infer<typeof ShopperSchema>

export const ShopperIdSchema = z.object({
  customerId: z
    .string()
    .meta({
      description:
        'Identifier for the Customer record associated with this Shopper record. This is an alternate identifier that some systems use to identify an individual shopper record',
    })
    .exactOptional(),
  shopperId: z.string(),
})

export type ShopperId = z.infer<typeof ShopperIdSchema>

export const ShopperStatusSchema = z.object({
  billingState: z
    .enum(['ABANDONED', 'INACTIVE', 'ACTIVE'])
    .meta({
      description:
        'Indicates the billing state of the Shopper.<br />ABANDONED: The shopper has not been billed in at least 10 years and has no active subscriptions.<br />INACTIVE: The shopper has been billed within the last 10 years but has no active subscriptions.<br />ACTIVE: The shopper has at least one active subscription.',
    })
    .exactOptional(),
})

export type ShopperStatus = z.infer<typeof ShopperStatusSchema>

export const ShopperUpdateSchema = z.object({
  email: z.email().exactOptional(),
  externalId: z.int().exactOptional(),
  marketId: z
    .enum([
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
    ])
    .exactOptional(),
  nameFirst: z.string().exactOptional(),
  nameLast: z.string().exactOptional(),
})

export type ShopperUpdate = z.infer<typeof ShopperUpdateSchema>

export const SubaccountCreateSchema = z.object({
  email: z.email(),
  externalId: z.int().exactOptional(),
  marketId: z
    .enum([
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
    ])
    .default('en-US')
    .exactOptional(),
  nameFirst: z.string(),
  nameLast: z.string(),
  password: z.string(),
})

export type SubaccountCreate = z.infer<typeof SubaccountCreateSchema>

export const postV1ShoppersSubaccountHandler = defineHandler({
  json: SubaccountCreateSchema,
  response: ShopperIdSchema,
})

export const getV1ShoppersShopperIdHandler = defineHandler({
  param: z.object({ shopperId: z.string() }),
  query: z.object({
    includes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('customerId')),
      )
      .exactOptional(),
  }),
  response: ShopperSchema,
})

export const postV1ShoppersShopperIdHandler = defineHandler({
  param: z.object({ shopperId: z.string() }),
  json: ShopperUpdateSchema,
  response: ShopperIdSchema,
})

export const deleteV1ShoppersShopperIdHandler = defineHandler({
  param: z.object({ shopperId: z.string().max(10) }),
  query: z.object({ auditClientIp: z.string() }),
})

export const putV1ShoppersShopperIdFactorsPasswordHandler = defineHandler({
  param: z.object({ shopperId: z.string() }),
  json: SecretSchema,
  response: ShopperIdSchema,
})

export const getV1ShoppersShopperIdStatusHandler = defineHandler({
  param: z.object({ shopperId: z.string().max(10) }),
  query: z.object({ auditClientIp: z.string() }),
  response: ShopperStatusSchema,
})
