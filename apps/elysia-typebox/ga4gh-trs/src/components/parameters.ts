import { t } from 'elysia'
import { DescriptorTypeWithPlainSchema } from './schemas'

export const VersionIdParamsSchema = t.String()

export const TypeParamsSchema = DescriptorTypeWithPlainSchema

export const IdParamsSchema = t.String()

export const LimitParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  default: 1000,
})

export const OffsetParamsSchema = t.String()

export const IncludeVersionsParamsSchema = t.Boolean({ default: true })
