import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputCollectionConversionXMLSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const CollectionToXMLRouter = t.router({
  postCollectionToXML: t.procedure
    .input(Schema.toStandardSchemaV1(InputCollectionConversionXMLSchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
