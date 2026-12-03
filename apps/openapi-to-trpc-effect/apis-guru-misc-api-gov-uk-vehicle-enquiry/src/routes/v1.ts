import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VehicleRequestSchema, VehicleSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Vehicles: t.procedure
    .input(Schema.toStandardSchemaV1(VehicleRequestSchema))
    .output(Schema.toStandardSchemaV1(VehicleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
