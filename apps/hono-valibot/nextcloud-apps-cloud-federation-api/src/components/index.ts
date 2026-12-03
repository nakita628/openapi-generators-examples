import * as v from 'valibot'

export const AddShareSchema = v.object({
  recipientDisplayName: v.string(),
  recipientUserId: v.optional(v.string()),
})

export type AddShare = v.InferOutput<typeof AddShareSchema>

export const ErrorSchema = v.object({ message: v.string() })

export type Error = v.InferOutput<typeof ErrorSchema>

export const ValidationErrorSchema = v.intersect([
  ErrorSchema,
  v.object({
    validationErrors: v.array(v.object({ name: v.string(), message: v.nullable(v.string()) })),
  }),
])

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
