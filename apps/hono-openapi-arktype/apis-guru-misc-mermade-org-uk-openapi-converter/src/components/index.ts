import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ValidationResultSchema = type({ openapi: 'string' }).configure({
  ref: 'validationResult',
})

export type ValidationResult = typeof ValidationResultSchema.infer
