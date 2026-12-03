import { t, type UnwrapSchema } from 'elysia'

export const QueryModel = {
  query_images_by_packageQuery: t.Object({
    name: t.String(),
    package_type: t.Optional(t.String()),
    version: t.Optional(t.String()),
    page: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  query_images_by_packageHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  query_images_by_vulnerabilityQuery: t.Object({
    vulnerability_id: t.String(),
    namespace: t.Optional(t.String()),
    affected_package: t.Optional(t.String()),
    severity: t.Optional(
      t.UnionEnum(['Unknown', 'Negligible', 'Low', 'Medium', 'High', 'Critical'], {
        default: undefined,
      }),
    ),
    vendor_only: t.Optional(t.Boolean({ default: true })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  query_images_by_vulnerabilityHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  query_vulnerabilitiesQuery: t.Object({
    id: t.Array(t.String()),
    affected_package: t.Optional(t.String()),
    affected_package_version: t.Optional(t.String()),
    page: t.Optional(t.String({ default: '1' })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    namespace: t.Optional(t.Array(t.String())),
  }),
} as const

export type QueryModel = { [k in keyof typeof QueryModel]: UnwrapSchema<(typeof QueryModel)[k]> }
