import { t, type UnwrapSchema } from 'elysia'

export const OpenapiJsonModel = { getOpenapiJsonResponse200: t.Object({}) } as const

export type OpenapiJsonModel = {
  [k in keyof typeof OpenapiJsonModel]: UnwrapSchema<(typeof OpenapiJsonModel)[k]>
}
