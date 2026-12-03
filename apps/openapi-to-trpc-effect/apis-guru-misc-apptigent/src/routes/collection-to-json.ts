import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputCollectionConversionSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const CollectionToJSONRouter = t.router({
  postCollectionToJSON: t.procedure
    .input(Schema.toStandardSchemaV1(InputCollectionConversionSchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
