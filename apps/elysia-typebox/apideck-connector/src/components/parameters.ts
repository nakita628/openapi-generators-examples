import { t } from 'elysia'
import { ApisFilterSchema, ConnectorsFilterSchema, UnifiedApiIdSchema } from './schemas'

export const ApisFilterParamsSchema = ApisFilterSchema

export const ApplicationIdParamsSchema = t.String()

export const ConnectorsFilterParamsSchema = ConnectorsFilterSchema

export const CursorParamsSchema = t.Union([t.String(), t.Null()])

export const DocIdParamsSchema = t.String()

export const IdParamsSchema = t.String()

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 200, default: 20 })

export const ResourceIdParamsSchema = t.String()

export const UnifiedApiParamsSchema = UnifiedApiIdSchema
