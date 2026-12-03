import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputCollectionSortSchema, OutputCollectionResultSchema } from '../components'

const t = initTRPC.create()

export const SortCollectionRouter = t.router({
  postSortCollection: t.procedure
    .input(Schema.toStandardSchemaV1(InputCollectionSortSchema))
    .output(Schema.toStandardSchemaV1(OutputCollectionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
