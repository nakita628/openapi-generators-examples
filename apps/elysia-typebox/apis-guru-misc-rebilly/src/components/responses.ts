import { t } from 'elysia'
import { CustomerSchema, ErrorSchema, InvalidErrorSchema } from './schemas'

export const ConflictResponseSchema = ErrorSchema

export const CustomerResponseSchema = CustomerSchema

export const ForbiddenResponseSchema = ErrorSchema

export const FoundResponseSchema = t.Void()

export const NotFoundResponseSchema = ErrorSchema

export const UnauthorizedResponseSchema = ErrorSchema

export const ValidationErrorResponseSchema = InvalidErrorSchema
