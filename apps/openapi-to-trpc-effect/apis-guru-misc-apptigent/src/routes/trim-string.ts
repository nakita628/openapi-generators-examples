import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputTrimStringSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const TrimStringRouter = t.router({
  postTrimString: t.procedure
    .input(Schema.toStandardSchemaV1(InputTrimStringSchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
