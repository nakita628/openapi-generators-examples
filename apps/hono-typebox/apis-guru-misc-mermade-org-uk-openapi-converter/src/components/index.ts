import { Type, type Static } from 'typebox'

export const ValidationResultSchema = Type.Object({ openapi: Type.String() })

export type ValidationResult = Static<typeof ValidationResultSchema>
