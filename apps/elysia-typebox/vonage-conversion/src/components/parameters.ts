import { t } from 'elysia'

export const DeliveredParamsSchema = t.Union([
  t.Literal(true),
  t.Literal(false),
  t.Literal(0),
  t.Literal(1),
])

export const MessageIdParamsSchema = t.String()

export const TimestampParamsSchema = t.String()
