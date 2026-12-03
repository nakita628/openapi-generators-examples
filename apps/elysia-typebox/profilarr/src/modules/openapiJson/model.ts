import { t, type UnwrapSchema } from 'elysia'

export const OpenapiJsonModel = {
  getOpenApiSpecResponse200: t.Object({}),
  getOpenApiSpecResponse403: t.Object({
    error: t.String({ example: 'Unauthorized', description: 'Error message' }),
  }),
} as const

export type OpenapiJsonModel = {
  [k in keyof typeof OpenapiJsonModel]: UnwrapSchema<(typeof OpenapiJsonModel)[k]>
}
