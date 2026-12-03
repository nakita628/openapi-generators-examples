import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputNumberRangeSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const RandomNumberRouter = t.router({
  postRandomNumber: t.procedure
    .input(Schema.toStandardSchemaV1(InputNumberRangeSchema))
    .output(Schema.toStandardSchemaV1(OutputNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
