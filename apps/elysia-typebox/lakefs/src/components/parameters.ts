import { t } from 'elysia'

export const PaginationPrefixParamsSchema = t.String()

export const PaginationAfterParamsSchema = t.String()

export const PaginationAmountParamsSchema = t.Integer({ minimum: -1, maximum: 1000, default: 100 })

export const PaginationDelimiterParamsSchema = t.String()

export const SearchStringParamsSchema = t.String()

export const IfNoneMatchParamsSchema = t.String()

export const IfMatchParamsSchema = t.String()

export const NoTombstoneParamsSchema = t.Boolean({ default: false })
