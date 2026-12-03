import { t, type UnwrapSchema } from 'elysia'

export const SpecificationModel = { getSpecificationResponse200: t.Object({}) } as const

export type SpecificationModel = {
  [k in keyof typeof SpecificationModel]: UnwrapSchema<(typeof SpecificationModel)[k]>
}
