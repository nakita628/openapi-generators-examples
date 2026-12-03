import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputStringContainsSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const ContainsStringRouter = t.router({
  postContainsString: t.procedure
    .input(Schema.toStandardSchemaV1(InputStringContainsSchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
