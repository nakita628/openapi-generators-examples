import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputCollectionModifySchema, OutputCollectionResultSchema } from '../components'

const t = initTRPC.create()

export const RemoveFromCollectionRouter = t.router({
  postRemoveFromCollection: t.procedure
    .input(Schema.toStandardSchemaV1(InputCollectionModifySchema))
    .output(Schema.toStandardSchemaV1(OutputCollectionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
