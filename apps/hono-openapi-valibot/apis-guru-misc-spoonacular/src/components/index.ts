import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AcceptParamsSchema = resolver(
  v.pipe(
    v.picklist(['application/json', 'text/html', 'media/*']),
    v.metadata({ examples: ['application/json'] }),
  ),
)
export const ContentTypeParamsSchema = resolver(
  v.pipe(
    v.picklist(['application/x-www-form-urlencoded', 'application/json', 'multipart/form-data']),
    v.metadata({ examples: ['application/json'] }),
  ),
)
export const DefaultCssParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    v.metadata({ examples: [false] }),
  ),
)
export const HashParamsSchema = resolver(v.string())
export const IdParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    v.metadata({ examples: [1] }),
  ),
)
export const IgnorePantryParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    v.metadata({ examples: [false] }),
  ),
)
export const IncludeNutritionParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const IncludeTasteParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    v.metadata({ examples: [false] }),
  ),
)
export const IngredientsParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['carrots,tomatoes'] })),
)
export const LanguageParamsSchema = resolver(
  v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] })),
)
export const LimitLicenseParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    v.metadata({ examples: [true] }),
  ),
)
export const NumberParamsSchema = resolver(
  v.pipe(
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
  ),
)
export const OffsetParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 0, maximum: 900 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(0),
    v.maxValue(900),
  ),
)
export const QueryParamsSchema = resolver(v.pipe(v.string(), v.metadata({ examples: ['burger'] })))
export const RgbParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['75,192,192'] })),
)
export const TagsParamsSchema = resolver(v.string())
export const UsernameParamsSchema = resolver(v.pipe(v.string(), v.metadata({ examples: ['dsky'] })))

export const ApiKeySchemeSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
