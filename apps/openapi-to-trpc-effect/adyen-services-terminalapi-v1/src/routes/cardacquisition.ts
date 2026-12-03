import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CardAcquisitionRequestSchema, CardAcquisitionResponseSchema } from '../components'

const t = initTRPC.create()

export const cardacquisitionRouter = t.router({
  postCardacquisition: t.procedure
    .input(Schema.toStandardSchemaV1(CardAcquisitionRequestSchema))
    .output(Schema.toStandardSchemaV1(CardAcquisitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
