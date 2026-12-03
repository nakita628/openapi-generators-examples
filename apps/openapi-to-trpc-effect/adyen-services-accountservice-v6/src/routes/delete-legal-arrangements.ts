import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteLegalArrangementRequestSchema, GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteLegalArrangementsRouter = t.router({
  postDeleteLegalArrangements: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLegalArrangementRequestSchema))
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
