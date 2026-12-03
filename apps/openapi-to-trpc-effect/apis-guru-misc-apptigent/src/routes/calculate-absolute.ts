import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputCalculateNumberSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const CalculateAbsoluteRouter = t.router({
  postCalculateAbsolute: t.procedure
    .input(Schema.toStandardSchemaV1(InputCalculateNumberSchema))
    .output(Schema.toStandardSchemaV1(OutputNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
