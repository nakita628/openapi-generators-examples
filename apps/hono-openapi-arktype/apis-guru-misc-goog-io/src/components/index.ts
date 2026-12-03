import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ValidationErrorSchema = type({
  loc: 'string[]',
  msg: 'string',
  type: 'string',
}).configure({ ref: 'ValidationError' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({
  'detail?': type(ValidationErrorSchema).array(),
}).configure({ ref: 'HTTPValidationError' })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const SerpDataSchema = type({ query: 'string', website: 'string' }).configure({
  ref: 'SerpData',
})

export type SerpData = typeof SerpDataSchema.infer

export const ApikeySecurityScheme = {
  description:
    'You can view and manage your API keys in the [Dashboard](https://goog.io/dashboard)',
  in: 'header',
  name: 'apikey',
  type: 'apiKey',
}
