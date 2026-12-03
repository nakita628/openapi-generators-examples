import { t } from 'elysia'

export const AnalyticsPageParamParamsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const GroupByParamParamsSchema = t.UnionEnum(['Yearly', 'Quarterly', 'Monthly', 'Weekly'], {
  default: undefined,
})

export const OrderParamParamsSchema = t.UnionEnum(['asc', 'desc'], {
  example: 'desc',
  default: 'desc',
})

export const PageParamParamsSchema = t.Integer({ minimum: 1, maximum: 1000, example: 1 })

export const ParametersOrderParamParamsSchema = t.UnionEnum(['asc', 'desc'], {
  example: 'asc',
  default: 'asc',
})

export const ParametersPageParamParamsSchema = t.Integer({ minimum: 1, maximum: 100, example: 1 })

export const ParametersSortParamParamsSchema = t.Literal('name', {
  example: 'name',
  default: 'name',
})

export const SortParamParamsSchema = t.UnionEnum(['filedDate', 'relevancy'], {
  example: 'filedDate',
  default: 'filedDate',
})
