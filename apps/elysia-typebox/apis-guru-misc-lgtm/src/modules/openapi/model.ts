import { t, type UnwrapSchema } from 'elysia'

export const OpenapiModel = { getSpecResponse200: t.Object({}) } as const

export type OpenapiModel = {
  [k in keyof typeof OpenapiModel]: UnwrapSchema<(typeof OpenapiModel)[k]>
}
