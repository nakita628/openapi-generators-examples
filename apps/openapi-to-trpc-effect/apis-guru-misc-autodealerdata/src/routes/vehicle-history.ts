import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { HistoryRespSchema } from '../components'

const t = initTRPC.create()

export const vehicleHistoryRouter = t.router({
  getVehicleHistory: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jwt: Schema.String, vin: Schema.String })))
    .output(Schema.toStandardSchemaV1(HistoryRespSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
