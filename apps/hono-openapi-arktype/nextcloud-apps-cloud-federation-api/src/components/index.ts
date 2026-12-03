import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AddShareSchema = type({
  recipientDisplayName: 'string',
  'recipientUserId?': 'string',
}).configure({ ref: 'AddShare' })

export type AddShare = typeof AddShareSchema.infer

export const ErrorSchema = type({ message: 'string' }).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const ValidationErrorSchema = type(ErrorSchema)
  .and(type({ validationErrors: type(type({ name: 'string', message: 'string | null' })).array() }))
  .configure({ ref: 'ValidationError' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
