import * as z from 'zod'

export const AcceptParamsSchema = z
  .enum(['application/json', 'text/html', 'media/*'])
  .meta({ examples: ['application/json'] })
export const ContentTypeParamsSchema = z
  .enum(['application/x-www-form-urlencoded', 'application/json', 'multipart/form-data'])
  .meta({ examples: ['application/json'] })
export const DefaultCssParamsSchema = z
  .stringbool()
  .default(true)
  .meta({ examples: [false] })
export const HashParamsSchema = z.string()
export const IdParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .meta({ examples: [1] })
export const IgnorePantryParamsSchema = z
  .stringbool()
  .default(false)
  .meta({ examples: [false] })
export const IncludeNutritionParamsSchema = z.stringbool().default(false)
export const IncludeTasteParamsSchema = z
  .stringbool()
  .default(false)
  .meta({ examples: [false] })
export const IngredientsParamsSchema = z.string().meta({ examples: ['carrots,tomatoes'] })
export const LanguageParamsSchema = z.enum(['en', 'de']).meta({ examples: ['en'] })
export const LimitLicenseParamsSchema = z
  .stringbool()
  .default(true)
  .meta({ examples: [true] })
export const NumberParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(100),
  )
  .default(10)
  .meta({ examples: [10] })
export const OffsetParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(0).max(900),
)
export const QueryParamsSchema = z.string().meta({ examples: ['burger'] })
export const RgbParamsSchema = z.string().meta({ examples: ['75,192,192'] })
export const TagsParamsSchema = z.string()
export const UsernameParamsSchema = z.string().meta({ examples: ['dsky'] })

export const ApiKeySchemeSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
