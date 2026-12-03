import { t } from 'elysia'

export const PaginatedParamsSchema = t.Boolean()

export const LimitParameterParamsSchema = t.Integer({ minimum: 1, maximum: 500, default: 10 })

export const OffsetParameterParamsSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  default: 0,
})
