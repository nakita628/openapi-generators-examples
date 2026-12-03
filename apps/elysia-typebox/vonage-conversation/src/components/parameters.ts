import { t } from 'elysia'
import { PageSizeSchema, RecordIndexSchema } from './schemas'

export const ConversationIdParamsSchema = t.String()

export const DateEndParamsSchema = t.String({ example: '2018-01-01 12:00:00' })

export const DateStartParamsSchema = t.String({ example: '2018-01-01 10:00:00' })

export const EventIdParamsSchema = t.String()

export const LegIdParamsSchema = t.String()

export const MemberIdParamsSchema = t.String()

export const OrderParamsSchema = t.UnionEnum(['asc', 'desc', 'ASC', 'DESC'], { default: 'asc' })

export const PageSizeParamsSchema = PageSizeSchema

export const RecordIndexParamsSchema = RecordIndexSchema

export const UserIdParamsSchema = t.String()
