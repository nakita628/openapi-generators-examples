import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FluxSchema } from '../components'

const t = initTRPC.create()

export const trappedRouter = t.router({
  getTrappedFluxMean: t.procedure
    .input(
      type({
        model: "'AE9' | 'AP9' | 'SPME' | 'SPMH' | 'SPMHE' | 'SPMO'",
        coord_sys: "'GDZ' | 'GEO' | 'GEI'",
        coord_units: "'KM' | 'RE'",
        coord1: 'number',
        coord2: 'number',
        coord3: 'number',
        year: 'number.integer',
        month: 'number.integer',
        day: 'number.integer',
        hour: 'number.integer',
        minute: 'number.integer',
        second: 'number.integer',
      }),
    )
    .output(FluxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrappedFluxPercentile: t.procedure
    .input(
      type({
        model: "'AE9' | 'AP9' | 'SPME' | 'SPMH' | 'SPMHE' | 'SPMO'",
        coord_sys: "'GDZ' | 'GEO' | 'GEI'",
        coord_units: "'KM' | 'RE'",
        coord1: 'number',
        coord2: 'number',
        coord3: 'number',
        year: 'number.integer',
        month: 'number.integer',
        day: 'number.integer',
        hour: 'number.integer',
        minute: 'number.integer',
        second: 'number.integer',
        percentile: 'number.integer',
      }),
    )
    .output(FluxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
