import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputCollectionSplitSchema, OutputMultiCollectionSchema } from '../components'

const t = initTRPC.create()

export const SplitCollectionRouter = t.router({
  postSplitCollection: t.procedure
    .input(Schema.toStandardSchemaV1(InputCollectionSplitSchema))
    .output(Schema.toStandardSchemaV1(OutputMultiCollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
