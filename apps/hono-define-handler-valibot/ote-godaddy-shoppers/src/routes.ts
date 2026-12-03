import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ErrorFieldSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'Short identifier for the error, suitable for indicating the specific error within client code',
    ),
  ),
  message: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Human-readable, English description of the problem with the contents of the field',
      ),
    ),
  ),
  path: v.pipe(
    v.string(),
    v.description(
      "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
    ),
  ),
  pathRelated: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'JSONPath referring to a field containing an error, which is referenced by `path`',
      ),
    ),
  ),
})

export type ErrorField = v.InferOutput<typeof ErrorFieldSchema>

export const ErrorSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'Short identifier for the error, suitable for indicating the specific error within client code',
    ),
  ),
  fields: v.optional(
    v.pipe(
      v.array(ErrorFieldSchema),
      v.description('List of the specific fields, and the errors found with their contents'),
    ),
  ),
  message: v.optional(
    v.pipe(v.string(), v.description('Human-readable, English description of the error')),
  ),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorLimitSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'Short identifier for the error, suitable for indicating the specific error within client code',
    ),
  ),
  fields: v.optional(
    v.pipe(
      v.array(ErrorFieldSchema),
      v.description('List of the specific fields, and the errors found with their contents'),
    ),
  ),
  message: v.optional(
    v.pipe(v.string(), v.description('Human-readable, English description of the error')),
  ),
  retryAfterSec: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of seconds to wait before attempting a similar request'),
  ),
})

export type ErrorLimit = v.InferOutput<typeof ErrorLimitSchema>

export const PasswordErrorSchema = v.partial(
  v.object({
    code: v.pipe(
      v.picklist([
        'PW_BLACK_LIST',
        'PW_TOO_SHORT',
        'PW_TOO_LONG',
        'PW_MISSING_UC',
        'PW_MISSING_NUM',
        'PW_RECENTLY_USED',
        'PW_NOT_UNIQUE',
      ]),
      v.description(
        'Short identifier for the error, suitable for indicating the specific error within client code',
      ),
    ),
    message: v.pipe(v.string(), v.description('Human-readable, English description of the error')),
    type: v.pipe(v.string(), v.description("Response type, always 'error'")),
  }),
)

export type PasswordError = v.InferOutput<typeof PasswordErrorSchema>

export const SecretSchema = v.partial(
  v.object({
    secret: v.pipe(
      v.string(),
      v.description("The secret value used to set a subaccount's password"),
      v.metadata({ examples: ['P@55w0rd+'] }),
    ),
  }),
)

export type Secret = v.InferOutput<typeof SecretSchema>

export const ShopperSchema = v.object({
  customerId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Identifier for the Customer record associated with this Shopper record. This is an alternate identifier that some systems use to identify an individual shopper record',
      ),
    ),
  ),
  email: v.pipe(v.string(), v.email()),
  externalId: v.optional(v.pipe(v.number(), v.integer())),
  marketId: v.optional(v.string(), 'en-US'),
  nameFirst: v.string(),
  nameLast: v.string(),
  shopperId: v.string(),
})

export type Shopper = v.InferOutput<typeof ShopperSchema>

export const ShopperIdSchema = v.object({
  customerId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Identifier for the Customer record associated with this Shopper record. This is an alternate identifier that some systems use to identify an individual shopper record',
      ),
    ),
  ),
  shopperId: v.string(),
})

export type ShopperId = v.InferOutput<typeof ShopperIdSchema>

export const ShopperStatusSchema = v.partial(
  v.object({
    billingState: v.pipe(
      v.picklist(['ABANDONED', 'INACTIVE', 'ACTIVE']),
      v.description(
        'Indicates the billing state of the Shopper.<br />ABANDONED: The shopper has not been billed in at least 10 years and has no active subscriptions.<br />INACTIVE: The shopper has been billed within the last 10 years but has no active subscriptions.<br />ACTIVE: The shopper has at least one active subscription.',
      ),
    ),
  }),
)

export type ShopperStatus = v.InferOutput<typeof ShopperStatusSchema>

export const ShopperUpdateSchema = v.partial(
  v.object({
    email: v.pipe(v.string(), v.email()),
    externalId: v.pipe(v.number(), v.integer()),
    marketId: v.picklist([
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
    nameFirst: v.string(),
    nameLast: v.string(),
  }),
)

export type ShopperUpdate = v.InferOutput<typeof ShopperUpdateSchema>

export const SubaccountCreateSchema = v.object({
  email: v.pipe(v.string(), v.email()),
  externalId: v.optional(v.pipe(v.number(), v.integer())),
  marketId: v.optional(
    v.picklist([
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
    'en-US',
  ),
  nameFirst: v.string(),
  nameLast: v.string(),
  password: v.string(),
})

export type SubaccountCreate = v.InferOutput<typeof SubaccountCreateSchema>

export const postV1ShoppersSubaccountHandler = defineHandler({
  json: SubaccountCreateSchema,
  response: ShopperIdSchema,
})

export const getV1ShoppersShopperIdHandler = defineHandler({
  param: v.object({ shopperId: v.string() }),
  query: v.partial(
    v.object({
      includes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('customerId')),
      ),
    }),
  ),
  response: ShopperSchema,
})

export const postV1ShoppersShopperIdHandler = defineHandler({
  param: v.object({ shopperId: v.string() }),
  json: ShopperUpdateSchema,
  response: ShopperIdSchema,
})

export const deleteV1ShoppersShopperIdHandler = defineHandler({
  param: v.object({ shopperId: v.pipe(v.string(), v.maxCodePoints(10)) }),
  query: v.object({ auditClientIp: v.string() }),
})

export const putV1ShoppersShopperIdFactorsPasswordHandler = defineHandler({
  param: v.object({ shopperId: v.string() }),
  json: SecretSchema,
  response: ShopperIdSchema,
})

export const getV1ShoppersShopperIdStatusHandler = defineHandler({
  param: v.object({ shopperId: v.pipe(v.string(), v.maxCodePoints(10)) }),
  query: v.object({ auditClientIp: v.string() }),
  response: ShopperStatusSchema,
})
