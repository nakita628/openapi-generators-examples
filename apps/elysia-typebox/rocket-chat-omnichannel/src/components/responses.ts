import { t } from 'elysia'

export const TrueSuccessResponseSchema = t.Object({ success: t.Optional(t.Boolean()) })

export const AuthorizationErrorResponseSchema = t.Object({
  success: t.Optional(t.Boolean()),
  error: t.Optional(t.String()),
})

export const PermissionErrorResponseSchema = t.Object({
  success: t.Optional(t.Boolean()),
  error: t.Optional(t.String()),
  errorType: t.Optional(t.String()),
})

export const StartendErrorResponseSchema = t.Object({
  success: t.Optional(t.Boolean()),
  error: t.Optional(t.String()),
  errorType: t.Optional(t.String()),
})
