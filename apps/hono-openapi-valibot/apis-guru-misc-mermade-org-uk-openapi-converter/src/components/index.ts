import * as v from 'valibot'

export const ValidationResultSchema = v.pipe(
  v.object({ openapi: v.string() }),
  v.metadata({ ref: 'validationResult' }),
)

export type ValidationResult = v.InferOutput<typeof ValidationResultSchema>
