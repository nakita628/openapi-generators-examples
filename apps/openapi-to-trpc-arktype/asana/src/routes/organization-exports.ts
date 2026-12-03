import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OrganizationExportCompactSchema, OrganizationExportRequestSchema } from '../components'

const t = initTRPC.create()

export const organizationExportsRouter = t.router({
  postOrganizationExports: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'created_at' | 'download_url' | 'organization' | 'organization.name' | 'state'",
        ).array(),
        'data?': OrganizationExportRequestSchema,
      }),
    )
    .output(type({ 'data?': OrganizationExportCompactSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationExportsOrganizationExportGid: t.procedure
    .input(
      type({
        organization_export_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'created_at' | 'download_url' | 'organization' | 'organization.name' | 'state'",
        ).array(),
      }),
    )
    .output(type({ 'data?': OrganizationExportCompactSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
