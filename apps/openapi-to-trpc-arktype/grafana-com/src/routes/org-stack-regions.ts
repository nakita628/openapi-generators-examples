import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetOrgStackRegions200ResponseSchema } from '../components'

const t = initTRPC.create()

export const orgStackRegionsRouter = t.router({
  getOrgStackRegions: t.procedure
    .input(type({ 'orgId?': 'number.integer', 'regionSlugOrId?': 'string' }))
    .output(GetOrgStackRegions200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
