import { t } from 'elysia'
import { ServiceSchema, ServiceViewSchema } from './schemas'

export const ServiceResponseResponseSchema = t.Union([ServiceSchema, ServiceViewSchema])
