import { t } from 'elysia'
import { AuthErrorSchema, ErrorSchema, RuleViolationErrorSchema } from './schemas'

export const NotFoundResponseSchema = ErrorSchema

export const MethodNotAllowedResponseSchema = ErrorSchema

export const ServerErrorResponseSchema = ErrorSchema

export const BadRequestResponseSchema = ErrorSchema

export const ConflictResponseSchema = ErrorSchema

export const RuleViolationConflictResponseSchema = RuleViolationErrorSchema

export const ArtifactContentResponseSchema = t.Void()

export const UnauthorizedResponseSchema = AuthErrorSchema

export const ForbiddenResponseSchema = AuthErrorSchema
