import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FormattedApiStackRegionSchema, GetStackRegions200ResponseSchema } from '../components'

const t = initTRPC.create()

export const stackRegionsRouter = t.router({
  getStackRegions: t.procedure
    .input(
      type({
        'countryCode?': 'string',
        'direction?': "'asc' | 'desc'",
        'id?': 'number.integer',
        'idIn?': 'number.integer[]',
        'labels?': 'string[]',
        'orderBy?': "'id' | 'createdAt' | 'updatedAt' | 'sortOrder'",
        'orgId?': 'number.integer',
        'provider?': "'aws' | 'gcp' | 'azure' | 'fedramp-palantir' | 'metal'",
        'providerRegion?': 'string',
        'slug?': 'string',
        'slugIn?': 'string[]',
      }),
    )
    .output(GetStackRegions200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStackRegionsClosest: t.procedure
    .input(
      type({
        'orgId?': 'number.integer',
        'provider?': "'aws' | 'gcp' | 'azure' | 'fedramp-palantir' | 'metal'",
      }),
    )
    .output(FormattedApiStackRegionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
