import { t } from 'elysia'

export const AvailabilityParamsSchema = t.UnionEnum(['all', 'available'], { default: 'available' })

export const CategoryParamsSchema = t.String()

export const ChannelParamsSchema = t.String()

export const IdentityCookieParamsSchema = t.Number({ format: 'double' })

export const InitialChildCountParamsSchema = t.Integer({ minimum: 1, maximum: 4, default: 4 })

export const LangParamsSchema = t.UnionEnum(['en', 'cy', 'ga', 'gd', 'pi'], { default: undefined })

export const MixinParamsSchema = t.UnionEnum(['live', 'promotions'], { default: undefined })

export const PageParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const PerPageParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const PidParamsSchema = t.String({
  pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$',
  minLength: 8,
})

export const QParamsSchema = t.String()

export const RightsParamsSchema = t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' })

export const SortParamsSchema = t.String()

export const SortDirectionParamsSchema = t.UnionEnum(['asc', 'desc'], { default: undefined })
