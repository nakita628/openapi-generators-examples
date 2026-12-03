import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FluxAtEnergySchema } from '../components'

const t = initTRPC.create()

export const gcrRouter = t.router({
  getGcrFluxDlr: t.procedure
    .input(
      type({
        year: 'number.integer',
        month: 'number.integer',
        day: 'number.integer',
        z: 'number',
        energy: 'number',
      }),
    )
    .output(FluxAtEnergySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
