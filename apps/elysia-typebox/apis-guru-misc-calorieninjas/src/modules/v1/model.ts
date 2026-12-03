import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  getV1NutritionQuery: t.Object({ query: t.String({ minLength: 0, maxLength: 1500 }) }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
