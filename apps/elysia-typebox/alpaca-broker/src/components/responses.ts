import { t } from 'elysia'
import { ErrorSchema } from './schemas'

export const _400ResponseSchema = t.Void()

export const _401ResponseSchema = t.Void()

export const _403ResponseSchema = t.Void()

export const _429ResponseSchema = t.Void()

export const _500ResponseSchema = t.Void()

export const BadRequestResponseSchema = ErrorSchema

export const ForbiddenResponseSchema = t.String()

export const IdempotencyKeyConflictResponseSchema = ErrorSchema

export const NotAuthorizedResponseSchema = ErrorSchema

export const NotFoundResponseSchema = ErrorSchema
