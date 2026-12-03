import { t } from 'elysia'
import { FeatureIdSchema, FeatureQuotaLimitSchema, IntervalSchema } from './schemas'

export const AppIdParamsSchema = t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' })

export const BrandTemplateIdParamsSchema = t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' })

export const ThreadIdParamsSchema = t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' })

export const ReplyIdParamsSchema = t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' })

export const DesignIdParamsSchema = t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' })

export const TransactionIdParameterParamsSchema = t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' })

export const PageIndicesParameterParamsSchema = t.Array(
  t.Integer({ format: 'int32', minimum: 1, maximum: 500 }),
  { maxItems: 4, example: [2, 3, 4] },
)

export const ExportIdParamsSchema = t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' })

export const FileIdParameterParamsSchema = t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' })

export const FolderIdParameterParamsSchema = t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' })

export const FeatureIdParamsSchema = FeatureIdSchema

export const FeatureQuotaLimitParamsSchema = FeatureQuotaLimitSchema

export const IntervalParamsSchema = IntervalSchema
