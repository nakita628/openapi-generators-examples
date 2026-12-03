import { t } from 'elysia'
import { ErrorSchema, RuleViolationErrorSchema } from './schemas'

export const ArtifactContentResponseSchema = t.Void()

export const BadRequestResponseSchema = ErrorSchema

export const ConflictResponseSchema = ErrorSchema

export const NotFoundResponseSchema = ErrorSchema

export const RuleViolationConflictResponseSchema = RuleViolationErrorSchema

export const ServerErrorResponseSchema = ErrorSchema
