import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const appsRouter = t.router({
  getAppsCount: t.procedure
    .output(
      type({
        'totalMarketplaceEnabled?': 'number.integer',
        'totalPrivateEnabled?': 'number.integer',
        'maxMarketplaceApps?': 'number.integer',
        'maxPrivateApps?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsBuildExternalAppRequest: t.procedure
    .output(type({ 'url?': 'string', 'success?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
