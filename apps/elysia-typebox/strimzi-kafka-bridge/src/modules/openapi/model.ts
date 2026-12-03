import { t, type UnwrapSchema } from 'elysia'

export const OpenapiModel = {
  openapiResponse200: t.String(),
  openapiv3Response200: t.String(),
} as const

export type OpenapiModel = {
  [k in keyof typeof OpenapiModel]: UnwrapSchema<(typeof OpenapiModel)[k]>
}
