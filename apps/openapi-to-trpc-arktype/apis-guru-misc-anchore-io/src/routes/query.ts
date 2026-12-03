import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PaginatedImageListSchema,
  PaginatedVulnerabilityListSchema,
  PaginatedVulnerableImageListSchema,
} from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  getQueryImagesByPackage: t.procedure
    .input(
      type({
        name: 'string',
        'package_type?': 'string',
        'version?': 'string',
        'page?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(PaginatedImageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryImagesByVulnerability: t.procedure
    .input(
      type({
        vulnerability_id: 'string',
        'namespace?': 'string',
        'affected_package?': 'string',
        'severity?': "'Unknown' | 'Negligible' | 'Low' | 'Medium' | 'High' | 'Critical'",
        'vendor_only?': 'boolean',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(PaginatedVulnerableImageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryVulnerabilities: t.procedure
    .input(
      type({
        id: 'string[]',
        'affected_package?': 'string',
        'affected_package_version?': 'string',
        'page?': 'string',
        'limit?': 'number.integer',
        'namespace?': 'string[]',
      }),
    )
    .output(PaginatedVulnerabilityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
