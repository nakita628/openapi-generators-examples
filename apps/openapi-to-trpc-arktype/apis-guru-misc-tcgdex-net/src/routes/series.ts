import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SerieResumeSchema, SerieSchema } from '../components'

const t = initTRPC.create()

export const seriesRouter = t.router({
  getSeries: t.procedure.output(type(SerieResumeSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSeriesSerie: t.procedure
    .input(type({ serie: 'string' }))
    .output(SerieSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
