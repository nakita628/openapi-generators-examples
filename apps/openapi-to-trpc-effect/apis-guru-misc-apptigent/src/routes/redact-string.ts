import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputRedactStringSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const RedactStringRouter = t.router({
  postRedactString: t.procedure
    .input(Schema.toStandardSchemaV1(InputRedactStringSchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
