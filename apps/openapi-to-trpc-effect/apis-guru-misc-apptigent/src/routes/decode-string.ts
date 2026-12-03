import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OutputStringSchema } from '../components'

const t = initTRPC.create()

export const DecodeStringRouter = t.router({
  postDecodeString: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String.annotate({ description: 'Encoded string variable or text value' }),
        }).annotate({ jsonSchemaExamples: [{ source: 'VGhlIGJyb3duIGNvdw==' }] }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
