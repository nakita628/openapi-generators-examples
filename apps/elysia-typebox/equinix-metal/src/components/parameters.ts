import { t } from 'elysia'

export const DeviceSearchParamsSchema = t.String()

export const ProjectNameParamsSchema = t.String()

export const PageParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 100000,
  default: 1,
})

export const PerPageParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 1000,
  default: 10,
})

export const IncludeParamsSchema = t.Array(t.String())

export const ExcludeParamsSchema = t.Array(t.String())
