import { t } from 'elysia'
import { IdentitySchema, IdentitySchemasSchema, MessageSchema, SessionSchema } from './schemas'

export const EmptyResponseResponseSchema = t.Void()

export const IdentitySchemasResponseSchema = IdentitySchemasSchema

export const ListCourierMessagesResponseSchema = t.Array(MessageSchema)

export const ListIdentitiesResponseSchema = t.Array(IdentitySchema)

export const ListIdentitySessionsResponseSchema = t.Array(SessionSchema)

export const ListMySessionsResponseSchema = t.Array(SessionSchema)

export const ListSessionsResponseSchema = t.Array(SessionSchema)
