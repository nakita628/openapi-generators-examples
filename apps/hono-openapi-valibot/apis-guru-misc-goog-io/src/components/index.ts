import * as v from 'valibot'

export const ValidationErrorSchema = v.pipe(
  v.object({ loc: v.array(v.string()), msg: v.string(), type: v.string() }),
  v.metadata({ ref: 'ValidationError' }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.pipe(
  v.partial(v.object({ detail: v.array(ValidationErrorSchema) })),
  v.metadata({ ref: 'HTTPValidationError' }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const SerpDataSchema = v.pipe(
  v.object({ query: v.string(), website: v.string() }),
  v.metadata({ ref: 'SerpData' }),
)

export type SerpData = v.InferOutput<typeof SerpDataSchema>

export const ApikeySecurityScheme = {
  description:
    'You can view and manage your API keys in the [Dashboard](https://goog.io/dashboard)',
  in: 'header',
  name: 'apikey',
  type: 'apiKey',
}
