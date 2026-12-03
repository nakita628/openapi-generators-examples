import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputTranslateStringSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const TranslateStringRouter = t.router({
  postTranslateString: t.procedure
    .input(Schema.toStandardSchemaV1(InputTranslateStringSchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
