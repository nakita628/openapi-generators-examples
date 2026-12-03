import { t } from 'elysia'
import { UuidSchemaSchema } from './schemas'

export const ConsentIdParamsSchema = t.String({ format: 'uuid' })

export const ConsentRequestIdParamsSchema = t.String({ format: 'uuid' })

export const LinkRefNumberParamsSchema = UuidSchemaSchema

export const XCMIDParamsSchema = t.String()

export const XHIPIDParamsSchema = t.String()

export const XHIUIDParamsSchema = t.String()

export const AuthorizationParamsSchema = t.String()

export const ServiceIdParamsSchema = t.String()
