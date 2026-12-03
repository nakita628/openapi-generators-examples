import { t, type UnwrapSchema } from 'elysia'

export const SpecificationOpenapiv3Model = {
  getOpenapiv3SpecificationResponse200: t.Object({}),
} as const

export type SpecificationOpenapiv3Model = {
  [k in keyof typeof SpecificationOpenapiv3Model]: UnwrapSchema<
    (typeof SpecificationOpenapiv3Model)[k]
  >
}
