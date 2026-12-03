import { t } from 'elysia'

export const ErrorResponseSchema = t.Object({
  error: t.Optional(
    t.Object({
      code: t.Optional(t.String()),
      message: t.Optional(t.String()),
      param: t.Optional(t.String()),
      type: t.Optional(t.String()),
    }),
  ),
})
