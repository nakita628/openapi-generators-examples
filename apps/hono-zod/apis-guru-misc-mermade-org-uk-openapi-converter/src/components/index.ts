import * as z from 'zod'

export const ValidationResultSchema = z.object({ openapi: z.string() })

export type ValidationResult = z.infer<typeof ValidationResultSchema>
