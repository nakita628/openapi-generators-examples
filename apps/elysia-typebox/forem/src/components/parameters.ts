import { t } from 'elysia'

export const PageParamParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 2147483647,
  default: 1,
})

export const PerPageParam10to1000ParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 1000,
  default: 10,
})

export const PerPageParam24to1000ParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 1000,
  default: 24,
})

export const PerPageParam30to1000ParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 1000,
  default: 30,
})

export const PerPageParam30to100ParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 100,
  default: 30,
})

export const PerPageParam80to1000ParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 1000,
  default: 80,
})

export const ListingCategoryParamParamsSchema = t.String()
