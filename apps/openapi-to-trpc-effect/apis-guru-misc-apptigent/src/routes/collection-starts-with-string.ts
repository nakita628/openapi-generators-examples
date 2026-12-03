import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputCollectionSearchSchema, OutputCollectionStringSchema } from '../components'

const t = initTRPC.create()

export const CollectionStartsWithStringRouter = t.router({
  postCollectionStartsWithString: t.procedure
    .input(Schema.toStandardSchemaV1(InputCollectionSearchSchema))
    .output(Schema.toStandardSchemaV1(OutputCollectionStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
