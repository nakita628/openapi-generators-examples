import { t } from 'elysia'
import { WebhookEventSchema } from './schemas'

export const _401InvalidWebhookDataResponseSchema = t.Void()

export const _200WebhookDataReceivedOkResponseSchema = WebhookEventSchema
