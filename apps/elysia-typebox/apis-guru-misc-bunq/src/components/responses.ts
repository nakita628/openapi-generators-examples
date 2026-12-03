import { t } from 'elysia'
import { ErrorSchema } from './schemas'

export const GenericErrorResponseSchema = t.Object({ Error: t.Optional(ErrorSchema) })
