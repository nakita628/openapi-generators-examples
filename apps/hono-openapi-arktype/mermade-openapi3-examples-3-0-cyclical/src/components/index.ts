import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const TopSchema = type({ 'cat?': type({ 'subcategories?': 'unknown[]' }) }).configure({
  ref: 'top',
})

export type Top = typeof TopSchema.infer
