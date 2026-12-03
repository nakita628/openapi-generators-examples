import { t, type UnwrapSchema } from 'elysia'
import { DiffSchema, ErrorSchema, SchemaSchema } from '../../components/schemas'

export const SchemaModel = {
  schemaSnapshotQuery: t.Object({
    export: t.Optional(
      t.UnionEnum(['csv', 'csv_utf8', 'json', 'xml', 'yaml'], { default: undefined }),
    ),
    includeCollections: t.Optional(t.Array(t.String())),
    excludeCollections: t.Optional(t.Array(t.String())),
  }),
  schemaSnapshotResponse200: t.Object({ data: t.Optional(SchemaSchema) }),
  schemaSnapshotResponse403: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  schemaApplyBody: t.Object({ data: t.Optional(DiffSchema) }),
  schemaApplyResponse403: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  schemaDiffQuery: t.Object({
    force: t.Optional(t.Boolean()),
    mode: t.Optional(t.UnionEnum(['merge', 'mirror'], { default: 'mirror' })),
  }),
  schemaDiffBody: t.Object({ data: t.Optional(SchemaSchema) }),
  schemaDiffResponse200: t.Object({ data: t.Optional(DiffSchema) }),
  schemaDiffResponse403: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type SchemaModel = { [k in keyof typeof SchemaModel]: UnwrapSchema<(typeof SchemaModel)[k]> }
