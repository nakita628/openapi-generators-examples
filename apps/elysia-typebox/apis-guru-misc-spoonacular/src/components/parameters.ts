import { t } from 'elysia'

export const AcceptParamsSchema = t.UnionEnum(['application/json', 'text/html', 'media/*'], {
  example: 'application/json',
  default: undefined,
})

export const ContentTypeParamsSchema = t.UnionEnum(
  ['application/x-www-form-urlencoded', 'application/json', 'multipart/form-data'],
  { example: 'application/json', default: undefined },
)

export const DefaultCssParamsSchema = t.Boolean({ example: false, default: true })

export const HashParamsSchema = t.String()

export const IdParamsSchema = t.Integer({ maximum: 9007199254740991, example: 1 })

export const IgnorePantryParamsSchema = t.Boolean({ example: false, default: false })

export const IncludeNutritionParamsSchema = t.Boolean({ default: false })

export const IncludeTasteParamsSchema = t.Boolean({ example: false, default: false })

export const IngredientsParamsSchema = t.String({ example: 'carrots,tomatoes' })

export const LanguageParamsSchema = t.UnionEnum(['en', 'de'], { example: 'en', default: undefined })

export const LimitLicenseParamsSchema = t.Boolean({ example: true, default: true })

export const NumberParamsSchema = t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })

export const OffsetParamsSchema = t.Integer({ minimum: 0, maximum: 900 })

export const QueryParamsSchema = t.String({ example: 'burger' })

export const RgbParamsSchema = t.String({ example: '75,192,192' })

export const TagsParamsSchema = t.String()

export const UsernameParamsSchema = t.String({ example: 'dsky' })
