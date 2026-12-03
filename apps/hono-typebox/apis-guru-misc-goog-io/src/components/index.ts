import { Type, type Static } from 'typebox'

export const ValidationErrorSchema = Type.Object({
  loc: Type.Array(Type.String()),
  msg: Type.String(),
  type: Type.String(),
})

export type ValidationError = Static<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Type.Object({
  detail: Type.Optional(Type.Array(ValidationErrorSchema)),
})

export type HTTPValidationError = Static<typeof HTTPValidationErrorSchema>

export const SerpDataSchema = Type.Object({ query: Type.String(), website: Type.String() })

export type SerpData = Static<typeof SerpDataSchema>

export const ApikeySecurityScheme = {
  description:
    'You can view and manage your API keys in the [Dashboard](https://goog.io/dashboard)',
  in: 'header',
  name: 'apikey',
  type: 'apiKey',
}
