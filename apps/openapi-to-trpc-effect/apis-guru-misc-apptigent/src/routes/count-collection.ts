import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputCollectionCountSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const CountCollectionRouter = t.router({
  postCountCollection: t.procedure
    .input(Schema.toStandardSchemaV1(InputCollectionCountSchema))
    .output(Schema.toStandardSchemaV1(OutputNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
