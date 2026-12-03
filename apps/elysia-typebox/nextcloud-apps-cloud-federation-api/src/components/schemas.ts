import { t } from 'elysia'

export const AddShareSchema = t.Object({
  recipientDisplayName: t.String(),
  recipientUserId: t.Optional(t.String()),
})

export const ErrorSchema = t.Object({ message: t.String() })

export const ValidationErrorSchema = t.Intersect([
  ErrorSchema,
  t.Object({
    validationErrors: t.Array(
      t.Object({ name: t.String(), message: t.Union([t.String(), t.Null()]) }),
    ),
  }),
])
