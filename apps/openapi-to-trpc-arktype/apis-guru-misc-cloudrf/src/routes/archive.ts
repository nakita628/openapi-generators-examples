import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const archiveRouter = t.router({
  getArchiveDelete: t.procedure.input(type({ cid: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getArchiveDeleteNetwork: t.procedure.input(type({ nid: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getArchiveExport: t.procedure
    .input(type({ file: 'string', fmt: "'kml' | 'kml' | 'kmzppa' | 'shp' | 'tiff'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArchiveList: t.procedure
    .input(
      type({
        'n?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'e?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        's?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'w?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
