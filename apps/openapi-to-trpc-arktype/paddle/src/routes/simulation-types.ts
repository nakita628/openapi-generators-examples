import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MetaSchema, SimulationTypeSchema } from '../components'

const t = initTRPC.create()

export const simulationTypesRouter = t.router({
  getSimulationTypes: t.procedure
    .output(type({ data: type(SimulationTypeSchema).array(), meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
