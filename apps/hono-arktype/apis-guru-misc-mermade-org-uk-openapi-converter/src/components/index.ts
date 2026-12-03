import { type } from 'arktype'

export const ValidationResultSchema = type({ openapi: 'string' })

export type ValidationResult = typeof ValidationResultSchema.infer
