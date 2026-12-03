import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  get_openapi_specResponse200: t.Record(t.String(), t.Unknown(), { title: 'SchemaNode' }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
