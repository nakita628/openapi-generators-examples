import { t } from 'elysia'

export const OrderParamParamsSchema = t.UnionEnum(['ASC', 'DESC'], { default: undefined })

export const OrderByParamParamsSchema = t.Literal('DATE')

export const LimitParamParamsSchema = t.Integer({ maximum: 200, default: 10 })

export const OffsetParamParamsSchema = t.Integer({ maximum: 9007199254740991, default: 0 })
