import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputCollectionReplaceSchema, OutputCollectionResultSchema } from '../components'

const t = initTRPC.create()

export const ReplaceValuesInCollectionRouter = t.router({
  postReplaceValuesInCollection: t.procedure
    .input(Schema.toStandardSchemaV1(InputCollectionReplaceSchema))
    .output(Schema.toStandardSchemaV1(OutputCollectionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
