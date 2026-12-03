import { t, type UnwrapSchema } from 'elysia'

export const SchemaModel = { getAPISchemaResponse200: t.Object({}) } as const

export type SchemaModel = { [k in keyof typeof SchemaModel]: UnwrapSchema<(typeof SchemaModel)[k]> }
