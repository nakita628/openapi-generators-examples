import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputCollectionFilterSchema, OutputCollectionResultSchema } from '../components'

const t = initTRPC.create()

export const FilterCollectionRouter = t.router({
  postFilterCollection: t.procedure
    .input(Schema.toStandardSchemaV1(InputCollectionFilterSchema))
    .output(Schema.toStandardSchemaV1(OutputCollectionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
