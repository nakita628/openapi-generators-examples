import { t, type UnwrapSchema } from 'elysia'

export const SchemasModel = {
  registration_schema_readParams: t.Object({ registration_schema_id: t.String() }),
} as const

export type SchemasModel = {
  [k in keyof typeof SchemasModel]: UnwrapSchema<(typeof SchemasModel)[k]>
}
