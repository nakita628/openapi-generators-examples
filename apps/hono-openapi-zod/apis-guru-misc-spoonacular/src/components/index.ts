import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AcceptParamsSchema = resolver(
  z.enum(['application/json', 'text/html', 'media/*']).meta({ examples: ['application/json'] }),
)
export const ContentTypeParamsSchema = resolver(
  z
    .enum(['application/x-www-form-urlencoded', 'application/json', 'multipart/form-data'])
    .meta({ examples: ['application/json'] }),
)
export const DefaultCssParamsSchema = resolver(
  z
    .stringbool()
    .default(true)
    .meta({ examples: [false] }),
)
export const HashParamsSchema = resolver(z.string())
export const IdParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .meta({ examples: [1] }),
)
export const IgnorePantryParamsSchema = resolver(
  z
    .stringbool()
    .default(false)
    .meta({ examples: [false] }),
)
export const IncludeNutritionParamsSchema = resolver(z.stringbool().default(false))
export const IncludeTasteParamsSchema = resolver(
  z
    .stringbool()
    .default(false)
    .meta({ examples: [false] }),
)
export const IngredientsParamsSchema = resolver(z.string().meta({ examples: ['carrots,tomatoes'] }))
export const LanguageParamsSchema = resolver(z.enum(['en', 'de']).meta({ examples: ['en'] }))
export const LimitLicenseParamsSchema = resolver(
  z
    .stringbool()
    .default(true)
    .meta({ examples: [true] }),
)
export const NumberParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(100),
    )
    .default(10)
    .meta({ examples: [10] }),
)
export const OffsetParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(0).max(900),
  ),
)
export const QueryParamsSchema = resolver(z.string().meta({ examples: ['burger'] }))
export const RgbParamsSchema = resolver(z.string().meta({ examples: ['75,192,192'] }))
export const TagsParamsSchema = resolver(z.string())
export const UsernameParamsSchema = resolver(z.string().meta({ examples: ['dsky'] }))

export const ApiKeySchemeSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
