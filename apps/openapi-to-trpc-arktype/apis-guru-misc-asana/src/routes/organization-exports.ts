import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OrganizationExportCompactSchema, OrganizationExportRequestSchema } from '../components'

const t = initTRPC.create()

export const organizationExportsRouter = t.router({
  postOrganizationExports: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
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
        'opt_fields?': 'string[]',
      }),
    )
    .output(type({ 'data?': OrganizationExportCompactSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
