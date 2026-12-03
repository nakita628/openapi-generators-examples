import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DonationRequestSchema, ModificationResultSchema } from '../components'

const t = initTRPC.create()

export const donateRouter = t.router({
  postDonate: t.procedure
    .input(Schema.toStandardSchemaV1(DonationRequestSchema))
    .output(Schema.toStandardSchemaV1(ModificationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
