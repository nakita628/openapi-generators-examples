import { t } from 'elysia'
import { ContentEncodingSchema } from './schemas'

export const OnBehalfOfParamsSchema = t.String()

export const BatchIdParamsSchema = t.String()

export const MailBodyCompressionParamsSchema = ContentEncodingSchema
