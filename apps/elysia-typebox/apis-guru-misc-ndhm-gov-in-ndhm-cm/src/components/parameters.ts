import { t } from 'elysia'
import { UuidSchemaSchema } from './schemas'

export const ConsentIdParamsSchema = t.String({ format: 'uuid' })

export const ConsentRequestIdParamsSchema = t.String({ format: 'uuid' })

export const LinkRefNumberParamsSchema = UuidSchemaSchema

export const AuthorizationParamsSchema = t.String()
