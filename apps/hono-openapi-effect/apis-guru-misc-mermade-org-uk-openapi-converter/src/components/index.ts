import { Schema } from 'effect'

export const ValidationResultSchema = Schema.Struct({ openapi: Schema.String }).annotate({
  identifier: 'validationResult',
})

export type ValidationResult = Schema.Schema.Type<typeof ValidationResultSchema>
