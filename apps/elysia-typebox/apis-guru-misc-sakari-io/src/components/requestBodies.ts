import { t } from 'elysia'
import { ContactRequestSchema } from './schemas'

export const ContactRequestBodySchema = ContactRequestSchema

export const ContactsRequestBodySchema = t.Array(ContactRequestSchema)
