import { type } from 'arktype'

export const TopSchema = type({ 'cat?': type({ 'subcategories?': 'unknown[]' }) })

export type Top = typeof TopSchema.infer
