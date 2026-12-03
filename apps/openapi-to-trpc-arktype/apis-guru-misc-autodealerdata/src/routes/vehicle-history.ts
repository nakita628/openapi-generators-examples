import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { HistoryRespSchema } from '../components'

const t = initTRPC.create()

export const vehicleHistoryRouter = t.router({
  getVehicleHistory: t.procedure
    .input(type({ jwt: 'string', vin: 'string' }))
    .output(HistoryRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
