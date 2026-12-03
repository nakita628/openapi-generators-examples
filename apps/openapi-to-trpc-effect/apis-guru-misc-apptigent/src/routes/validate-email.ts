import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OutputStringSchema } from '../components'

const t = initTRPC.create()

export const ValidateEmailRouter = t.router({
  postValidateEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String.annotate({ description: 'String variable or text value' }),
        }).annotate({ jsonSchemaExamples: [{ source: 'some user @ bademail-com' }] }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
