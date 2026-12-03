import { t, type UnwrapSchema } from 'elysia'
import {
  OrganizationExportCompactSchema,
  OrganizationExportRequestSchema,
} from '../../components/schemas'

export const OrganizationExportsModel = {
  createOrganizationExportQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(['created_at', 'download_url', 'organization', 'organization.name', 'state'], {
          default: undefined,
        }),
      ),
    ),
  }),
  createOrganizationExportBody: t.Object({ data: t.Optional(OrganizationExportRequestSchema) }),
  createOrganizationExportResponse201: t.Object({
    data: t.Optional(OrganizationExportCompactSchema),
  }),
  getOrganizationExportParams: t.Object({ organization_export_gid: t.String() }),
  getOrganizationExportQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(['created_at', 'download_url', 'organization', 'organization.name', 'state'], {
          default: undefined,
        }),
      ),
    ),
  }),
  getOrganizationExportResponse200: t.Object({ data: t.Optional(OrganizationExportCompactSchema) }),
} as const

export type OrganizationExportsModel = {
  [k in keyof typeof OrganizationExportsModel]: UnwrapSchema<(typeof OrganizationExportsModel)[k]>
}
