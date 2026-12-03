import { t, type UnwrapSchema } from 'elysia'

export const OutlineSchemaModel = {
  story_outline_schemaParams: t.Object({ schema_version: t.String() }),
} as const

export type OutlineSchemaModel = {
  [k in keyof typeof OutlineSchemaModel]: UnwrapSchema<(typeof OutlineSchemaModel)[k]>
}
