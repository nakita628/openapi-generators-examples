import { t, type UnwrapSchema } from 'elysia'

export const SchemasModel = {
  listIdentitySchemasQuery: t.Object({
    per_page: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 250 })),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 500, default: 250 })),
    page_token: t.Optional(t.String()),
  }),
  getIdentitySchemaParams: t.Object({ id: t.String() }),
} as const

export type SchemasModel = {
  [k in keyof typeof SchemasModel]: UnwrapSchema<(typeof SchemasModel)[k]>
}
