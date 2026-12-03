import { t, type UnwrapSchema } from 'elysia'
import { ExtensionSchemaSchema, PaginationSchema } from '../../components/schemas'

export const ExtensionSchemasModel = {
  listExtensionSchemasQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
  }),
  listExtensionSchemasHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listExtensionSchemasResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ extension_schemas: t.Array(ExtensionSchemaSchema) }),
  ]),
  listExtensionSchemasResponse400: t.Unknown(),
  listExtensionSchemasResponse401: t.Unknown(),
  listExtensionSchemasResponse403: t.Unknown(),
  listExtensionSchemasResponse429: t.Unknown(),
  getExtensionSchemaParams: t.Object({ id: t.String() }),
  getExtensionSchemaHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getExtensionSchemaResponse200: t.Object({ extension_schema: ExtensionSchemaSchema }),
  getExtensionSchemaResponse400: t.Unknown(),
  getExtensionSchemaResponse401: t.Unknown(),
  getExtensionSchemaResponse403: t.Unknown(),
  getExtensionSchemaResponse404: t.Unknown(),
  getExtensionSchemaResponse429: t.Unknown(),
} as const

export type ExtensionSchemasModel = {
  [k in keyof typeof ExtensionSchemasModel]: UnwrapSchema<(typeof ExtensionSchemasModel)[k]>
}
