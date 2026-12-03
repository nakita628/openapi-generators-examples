import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputCalculatePowerSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const CalculatePowerRouter = t.router({
  postCalculatePower: t.procedure
    .input(Schema.toStandardSchemaV1(InputCalculatePowerSchema))
    .output(Schema.toStandardSchemaV1(OutputNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
