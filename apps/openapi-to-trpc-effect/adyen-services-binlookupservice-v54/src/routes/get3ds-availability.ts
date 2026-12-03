import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ThreeDSAvailabilityRequestSchema, ThreeDSAvailabilityResponseSchema } from '../components'

const t = initTRPC.create()

export const get3dsAvailabilityRouter = t.router({
  postGet3dsAvailability: t.procedure
    .input(Schema.toStandardSchemaV1(ThreeDSAvailabilityRequestSchema))
    .output(Schema.toStandardSchemaV1(ThreeDSAvailabilityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
