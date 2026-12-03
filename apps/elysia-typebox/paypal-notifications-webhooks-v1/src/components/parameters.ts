import { t } from 'elysia'

export const AnchorTypeParamsSchema = t.UnionEnum(['APPLICATION', 'ACCOUNT'], {
  default: 'APPLICATION',
})

export const WebhookIdParamsSchema = t.String()

export const WebhookLookupIdParamsSchema = t.String()

export const PageSizeParamsSchema = t.Integer({ maximum: 9007199254740991, default: 10 })

export const StartTimeParamsSchema = t.String()

export const EndTimeParamsSchema = t.String()

export const TransactionIdParamsSchema = t.String()

export const EventTypeParamsSchema = t.String()

export const EventIdParamsSchema = t.String({ pattern: '^[a-zA-Z0-9]+$', maxLength: 50 })
