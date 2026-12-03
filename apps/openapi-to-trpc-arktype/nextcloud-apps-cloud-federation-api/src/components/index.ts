import { type } from 'arktype'

export const AddShareSchema = type({ recipientDisplayName: 'string', 'recipientUserId?': 'string' })

export type AddShareSchema = typeof AddShareSchema.infer

export const ErrorSchema = type({ message: 'string' })

export type ErrorSchema = typeof ErrorSchema.infer

export const ValidationErrorSchema = type(ErrorSchema).and(
  type({ validationErrors: type(type({ name: 'string', message: 'string | null' })).array() }),
)

export type ValidationErrorSchema = typeof ValidationErrorSchema.infer
