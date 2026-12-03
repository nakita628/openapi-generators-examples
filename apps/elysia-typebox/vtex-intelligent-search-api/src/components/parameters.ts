import { t } from 'elysia'

export const FacetsPathParamsSchema = t.Union([t.String({ default: '/' }), t.Null()])

export const FuzzyParamsSchema = t.String()

export const HideUnavailableItemsParamsSchema = t.Boolean({ default: false })

export const LocaleParamsSchema = t.Union([t.String(), t.Null()])

export const OperatorParamsSchema = t.UnionEnum(['and', 'or'], { default: undefined })

export const QueryParamsSchema = t.String()
