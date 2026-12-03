import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputCalculateNumbersSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const CalculateDivisionRouter = t.router({
  postCalculateDivision: t.procedure
    .input(Schema.toStandardSchemaV1(InputCalculateNumbersSchema))
    .output(Schema.toStandardSchemaV1(OutputNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
