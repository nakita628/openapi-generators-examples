import { Type, type Static } from 'typebox'

export const AddShareSchema = Type.Object({
  recipientDisplayName: Type.String(),
  recipientUserId: Type.Optional(Type.String()),
})

export type AddShare = Static<typeof AddShareSchema>

export const ErrorSchema = Type.Object({ message: Type.String() })

export type Error = Static<typeof ErrorSchema>

export const ValidationErrorSchema = Type.Intersect([
  ErrorSchema,
  Type.Object({
    validationErrors: Type.Array(
      Type.Object({ name: Type.String(), message: Type.Union([Type.String(), Type.Null()]) }),
    ),
  }),
])

export type ValidationError = Static<typeof ValidationErrorSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
