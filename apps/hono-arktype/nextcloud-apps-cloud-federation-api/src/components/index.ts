import { type } from 'arktype'

export const AddShareSchema = type({ recipientDisplayName: 'string', 'recipientUserId?': 'string' })

export type AddShare = typeof AddShareSchema.infer

export const ErrorSchema = type({ message: 'string' })

export type Error = typeof ErrorSchema.infer

export const ValidationErrorSchema = type(ErrorSchema).and(
  type({ validationErrors: type(type({ name: 'string', message: 'string | null' })).array() }),
)

export type ValidationError = typeof ValidationErrorSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
