import { t } from 'elysia'

export const ConversationIdParameterParamsSchema = t.String()

export const CursorParamsSchema = t.String()

export const DateEndParamsSchema = t.String()

export const DateStartParamsSchema = t.String()

export const EndIdParameterParamsSchema = t.String()

export const EventIdParameterParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const EventTypeParameterParamsSchema = t.String()

export const MemberIdParameterParamsSchema = t.String()

export const OrderParamsSchema = t.UnionEnum(['asc', 'desc'], { default: 'asc' })

export const PageSizeParamsSchema = t.Integer({ maximum: 100, default: 10 })

export const StartIdParameterParamsSchema = t.String()

export const UserIdParameterParamsSchema = t.String()
