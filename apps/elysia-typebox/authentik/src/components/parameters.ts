import { t } from 'elysia'

export const QueryNameParamsSchema = t.String()

export const QueryPaginationOrderingParamsSchema = t.String()

export const QueryPaginationPageParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const QueryPaginationPageSizeParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const QuerySearchParamsSchema = t.String()
