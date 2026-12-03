import * as v from 'valibot'

export const AcceptParamsSchema = v.pipe(
  v.picklist(['application/json', 'text/html', 'media/*']),
  v.metadata({ examples: ['application/json'] }),
)
export const ContentTypeParamsSchema = v.pipe(
  v.picklist(['application/x-www-form-urlencoded', 'application/json', 'multipart/form-data']),
  v.metadata({ examples: ['application/json'] }),
)
export const DefaultCssParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'true',
  ),
  v.metadata({ examples: [false] }),
)
export const HashParamsSchema = v.string()
export const IdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
  v.metadata({ examples: [1] }),
)
export const IgnorePantryParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
  v.metadata({ examples: [false] }),
)
export const IncludeNutritionParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const IncludeTasteParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
  v.metadata({ examples: [false] }),
)
export const IngredientsParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['carrots,tomatoes'] }),
)
export const LanguageParamsSchema = v.pipe(
  v.picklist(['en', 'de']),
  v.metadata({ examples: ['en'] }),
)
export const LimitLicenseParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'true',
  ),
  v.metadata({ examples: [true] }),
)
export const NumberParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(100),
    ),
    '10',
  ),
  v.metadata({ examples: [10], default: 10 }),
)
export const OffsetParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 0, maximum: 900 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(0),
  v.maxValue(900),
)
export const QueryParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['burger'] }))
export const RgbParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['75,192,192'] }))
export const TagsParamsSchema = v.string()
export const UsernameParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['dsky'] }))

export const ApiKeySchemeSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
