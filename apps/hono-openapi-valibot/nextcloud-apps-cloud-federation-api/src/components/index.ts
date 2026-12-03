import * as v from 'valibot'

export const AddShareSchema = v.pipe(
  v.object({ recipientDisplayName: v.string(), recipientUserId: v.optional(v.string()) }),
  v.metadata({ ref: 'AddShare' }),
)

export type AddShare = v.InferOutput<typeof AddShareSchema>

export const ErrorSchema = v.pipe(v.object({ message: v.string() }), v.metadata({ ref: 'Error' }))

export type Error = v.InferOutput<typeof ErrorSchema>

export const ValidationErrorSchema = v.pipe(
  v.intersect([
    ErrorSchema,
    v.object({
      validationErrors: v.array(v.object({ name: v.string(), message: v.nullable(v.string()) })),
    }),
  ]),
  v.metadata({ ref: 'ValidationError' }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
