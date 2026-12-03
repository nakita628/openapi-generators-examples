import { initTRPC, TRPCError } from '@trpc/server'
import { InputXmlConversionJSONSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const XMLtoJSONRouter = t.router({
  postXMLtoJSON: t.procedure
    .input(InputXmlConversionJSONSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
