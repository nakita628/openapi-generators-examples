import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteShareholderRequestSchema, GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteShareholdersRouter = t.router({
  postDeleteShareholders: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteShareholderRequestSchema))
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
