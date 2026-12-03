import { t } from 'elysia'

export const ExpandParamsSchema = t.Array(t.String())

export const FieldsParamsSchema = t.Array(t.String())

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991, default: 20 })

export const PageParamsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })
