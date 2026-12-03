import { t } from 'elysia'
import {
  CollectionsSortSchema,
  CommentsSortSchema,
  IssuesFilterSchema,
  TicketsSortSchema,
} from './schemas'

export const ApplicationIdParamsSchema = t.String()

export const CollectionIdParamsSchema = t.String({ example: 'apideck-io' })

export const CollectionsSortParamsSchema = CollectionsSortSchema

export const CommentsSortParamsSchema = CommentsSortSchema

export const ConsumerIdParamsSchema = t.String()

export const CursorParamsSchema = t.Union([t.String(), t.Null()])

export const FieldsParamsSchema = t.Union([t.String(), t.Null()])

export const IdParamsSchema = t.String()

export const IssuesFilterParamsSchema = IssuesFilterSchema

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 200, default: 20 })

export const RawParamsSchema = t.Boolean({ default: false })

export const ServiceIdParamsSchema = t.String()

export const TicketIdParamsSchema = t.String()

export const TicketsSortParamsSchema = TicketsSortSchema
