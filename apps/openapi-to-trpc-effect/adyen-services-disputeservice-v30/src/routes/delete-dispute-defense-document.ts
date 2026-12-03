import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteDefenseDocumentRequestSchema,
  DeleteDefenseDocumentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const deleteDisputeDefenseDocumentRouter = t.router({
  postDeleteDisputeDefenseDocument: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDefenseDocumentRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDefenseDocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
