import { t, type UnwrapSchema } from 'elysia'

export const OpenapiJsonModel = {
  getOpenAPISpecJSONResponse200: t.Object({}, { description: 'OpenAPI 3.0 document.' }),
} as const

export type OpenapiJsonModel = {
  [k in keyof typeof OpenapiJsonModel]: UnwrapSchema<(typeof OpenapiJsonModel)[k]>
}
