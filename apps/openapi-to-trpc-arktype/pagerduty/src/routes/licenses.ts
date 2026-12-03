import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LicenseWithCountsSchema } from '../components'

const t = initTRPC.create()

export const licensesRouter = t.router({
  getLicenses: t.procedure
    .output(type({ 'licenses?': type(LicenseWithCountsSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
