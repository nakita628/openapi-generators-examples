import { t } from 'elysia'
import { ContactSchema, SubscriptionSchema } from './schemas'

export const ContactRequestBodySchema = ContactSchema

export const SubscriptionRequestBodySchema = SubscriptionSchema

export const TimelineItemRequestBodySchema = t.Unknown()
