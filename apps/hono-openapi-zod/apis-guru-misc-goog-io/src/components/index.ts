import * as z from 'zod'

export const ValidationErrorSchema = z
  .object({ loc: z.array(z.string()), msg: z.string(), type: z.string() })
  .meta({ ref: 'ValidationError' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z
  .object({ detail: z.array(ValidationErrorSchema).exactOptional() })
  .meta({ ref: 'HTTPValidationError' })

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const SerpDataSchema = z
  .object({ query: z.string(), website: z.string() })
  .meta({ ref: 'SerpData' })

export type SerpData = z.infer<typeof SerpDataSchema>

export const ApikeySecurityScheme = {
  description:
    'You can view and manage your API keys in the [Dashboard](https://goog.io/dashboard)',
  in: 'header',
  name: 'apikey',
  type: 'apiKey',
}
