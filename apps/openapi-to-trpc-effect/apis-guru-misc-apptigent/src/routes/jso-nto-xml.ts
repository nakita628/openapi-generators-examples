import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputJsonConversionXMLSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const JSONtoXMLRouter = t.router({
  postJSONtoXML: t.procedure
    .input(Schema.toStandardSchemaV1(InputJsonConversionXMLSchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
