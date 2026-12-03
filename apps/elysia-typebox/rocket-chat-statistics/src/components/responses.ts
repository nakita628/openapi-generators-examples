import { t } from 'elysia'

export const AuthorizationErrorResponseSchema = t.Object({
  success: t.Optional(t.Boolean()),
  error: t.Optional(t.String()),
})

export const ForbiddenErrorResponseSchema = t.Object({
  success: t.Optional(t.Boolean()),
  error: t.Optional(t.String()),
  errorType: t.Optional(t.String()),
})

export const KeyErrorResponseSchema = t.Object({
  success: t.Optional(t.Boolean()),
  error: t.Optional(t.String()),
  errorType: t.Optional(t.String()),
})

export const TrueSuccessResponseSchema = t.Object({ success: t.Optional(t.Boolean()) })
