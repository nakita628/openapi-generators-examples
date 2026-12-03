import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const parcelsRouter = t.router({
  getParcelsPidsSiteIDOutputFormat: t.procedure
    .input(
      type({
        siteID: 'string',
        outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
