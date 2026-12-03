import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputSplitStringSchema, OutputStringArraySchema } from '../components'

const t = initTRPC.create()

export const SplitStringRouter = t.router({
  postSplitString: t.procedure
    .input(Schema.toStandardSchemaV1(InputSplitStringSchema))
    .output(Schema.toStandardSchemaV1(OutputStringArraySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
