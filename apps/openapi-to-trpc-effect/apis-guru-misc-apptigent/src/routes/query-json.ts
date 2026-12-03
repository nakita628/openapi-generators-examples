import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputDataQuerySchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const QueryJSONRouter = t.router({
  postQueryJSON: t.procedure
    .input(Schema.toStandardSchemaV1(InputDataQuerySchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
