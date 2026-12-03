import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OutputStringSchema } from '../components'

const t = initTRPC.create()

export const URLDecodeRouter = t.router({
  postURLDecode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String.annotate({ description: 'Encoded string variable or text value' }),
        }).annotate({ jsonSchemaExamples: [{ source: 'The%20brown%20cow' }] }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
