import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputJoinStringsSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const JoinStringsRouter = t.router({
  postJoinStrings: t.procedure
    .input(Schema.toStandardSchemaV1(InputJoinStringsSchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
