import { t, type UnwrapSchema } from 'elysia'

export const SchemasModel = {
  GetSchemasHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetSchemaParams: t.Object({ DtoDataType: t.String() }),
  GetSchemaHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetSchemaResponse200: t.File(),
} as const

export type SchemasModel = {
  [k in keyof typeof SchemasModel]: UnwrapSchema<(typeof SchemasModel)[k]>
}
