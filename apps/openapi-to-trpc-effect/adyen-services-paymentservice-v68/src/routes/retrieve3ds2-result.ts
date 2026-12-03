import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ThreeDS2ResultRequestSchema, ThreeDS2ResultResponseSchema } from '../components'

const t = initTRPC.create()

export const retrieve3ds2ResultRouter = t.router({
  postRetrieve3ds2Result: t.procedure
    .input(Schema.toStandardSchemaV1(ThreeDS2ResultRequestSchema))
    .output(Schema.toStandardSchemaV1(ThreeDS2ResultResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
