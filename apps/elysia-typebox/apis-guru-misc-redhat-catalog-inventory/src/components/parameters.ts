import { t } from 'elysia'

export const IDParamsSchema = t.String({ pattern: '^\\d+$' })

export const QueryFilterParamsSchema = t.Object({})

export const QueryLimitParamsSchema = t.Integer({ minimum: 1, maximum: 1000, default: 100 })

export const QueryOffsetParamsSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  default: 0,
})

export const QuerySortByParamsSchema = t.Object({})

export const UUIDParamsSchema = t.String({
  pattern: '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}',
})
