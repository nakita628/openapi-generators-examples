import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputXmlConversionJSONSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const XMLtoJSONRouter = t.router({
  postXMLtoJSON: t.procedure
    .input(Schema.toStandardSchemaV1(InputXmlConversionJSONSchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
