import { t } from 'elysia'
import { ErrorSchema } from './schemas'

export const NotFoundResponseSchema = ErrorSchema

export const ValidationResponseSchema = ErrorSchema

export const UnauthorizedResponseSchema = ErrorSchema

export const UnauthenticatedResponseSchema = ErrorSchema

export const RateLimitedResponseSchema = t.Object({
  ok: t.Optional(t.Boolean({ example: false })),
  error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
  status: t.Optional(t.Number({ example: 429 })),
})
