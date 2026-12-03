import { t } from 'elysia'

export const UnauthorizedResponseSchema = t.Object({
  error: t.Optional(t.String({ example: 'Unauthorized' })),
})

export const ForbiddenResponseSchema = t.Object({
  error: t.Optional(t.String({ example: 'Invalid CSRF token.' })),
})
