import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteSignatoriesRequestSchema, GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteSignatoriesRouter = t.router({
  postDeleteSignatories: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSignatoriesRequestSchema))
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
