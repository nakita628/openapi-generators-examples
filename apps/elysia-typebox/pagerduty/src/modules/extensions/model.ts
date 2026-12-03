import { t, type UnwrapSchema } from 'elysia'
import { ExtensionSchema, PaginationSchema } from '../../components/schemas'

export const ExtensionsModel = {
  listExtensionsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
    query: t.Optional(t.String()),
    extension_object_id: t.Optional(t.String()),
    extension_schema_id: t.Optional(t.String()),
    'include[]': t.Optional(
      t.UnionEnum(['extension_objects', 'extension_schemas'], { default: undefined }),
    ),
  }),
  listExtensionsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listExtensionsResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ extensions: t.Array(ExtensionSchema) }),
  ]),
  listExtensionsResponse400: t.Unknown(),
  listExtensionsResponse401: t.Unknown(),
  listExtensionsResponse403: t.Unknown(),
  createExtensionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createExtensionBody: t.Object({ extension: ExtensionSchema }),
  createExtensionResponse201: t.Object({ extension: ExtensionSchema }),
  createExtensionResponse400: t.Unknown(),
  createExtensionResponse401: t.Unknown(),
  createExtensionResponse402: t.Unknown(),
  createExtensionResponse403: t.Unknown(),
  getExtensionParams: t.Object({ id: t.String() }),
  getExtensionQuery: t.Object({
    'include[]': t.Optional(
      t.UnionEnum(['extension_schemas', 'extension_objects', 'temporarily_disabled'], {
        default: undefined,
      }),
    ),
  }),
  getExtensionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getExtensionResponse200: t.Object({ extension: ExtensionSchema }),
  getExtensionResponse400: t.Unknown(),
  getExtensionResponse401: t.Unknown(),
  getExtensionResponse403: t.Unknown(),
  getExtensionResponse404: t.Unknown(),
  updateExtensionParams: t.Object({ id: t.String() }),
  updateExtensionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateExtensionBody: t.Object({ extension: ExtensionSchema }),
  updateExtensionResponse200: t.Object({ extension: ExtensionSchema }),
  updateExtensionResponse401: t.Unknown(),
  updateExtensionResponse402: t.Unknown(),
  updateExtensionResponse403: t.Unknown(),
  updateExtensionResponse404: t.Unknown(),
  deleteExtensionParams: t.Object({ id: t.String() }),
  deleteExtensionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteExtensionResponse401: t.Unknown(),
  deleteExtensionResponse403: t.Unknown(),
  deleteExtensionResponse404: t.Unknown(),
  enableExtensionParams: t.Object({ id: t.String() }),
  enableExtensionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  enableExtensionResponse200: t.Object({ extension: ExtensionSchema }),
  enableExtensionResponse400: t.Unknown(),
  enableExtensionResponse401: t.Unknown(),
  enableExtensionResponse403: t.Unknown(),
  enableExtensionResponse404: t.Unknown(),
} as const

export type ExtensionsModel = {
  [k in keyof typeof ExtensionsModel]: UnwrapSchema<(typeof ExtensionsModel)[k]>
}
