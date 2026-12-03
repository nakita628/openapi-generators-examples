import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputJsonConversionHTMLSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const JSONtoHTMLRouter = t.router({
  postJSONtoHTML: t.procedure
    .input(Schema.toStandardSchemaV1(InputJsonConversionHTMLSchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
