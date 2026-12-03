import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SupplyDefenseDocumentRequestSchema,
  SupplyDefenseDocumentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const supplyDefenseDocumentRouter = t.router({
  postSupplyDefenseDocument: t.procedure
    .input(Schema.toStandardSchemaV1(SupplyDefenseDocumentRequestSchema))
    .output(Schema.toStandardSchemaV1(SupplyDefenseDocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
