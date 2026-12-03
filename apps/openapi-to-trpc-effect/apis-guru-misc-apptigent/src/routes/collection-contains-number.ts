import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputCollectionSearchNumericSchema, OutputCollectionNumberSchema } from '../components'

const t = initTRPC.create()

export const CollectionContainsNumberRouter = t.router({
  postCollectionContainsNumber: t.procedure
    .input(Schema.toStandardSchemaV1(InputCollectionSearchNumericSchema))
    .output(Schema.toStandardSchemaV1(OutputCollectionNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
