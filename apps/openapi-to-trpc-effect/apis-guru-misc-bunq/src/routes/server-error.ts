import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ServerErrorCreateSchema, ServerErrorSchema } from '../components'

const t = initTRPC.create()

export const serverErrorRouter = t.router({
  postServerError: t.procedure
    .input(Schema.toStandardSchemaV1(ServerErrorSchema))
    .output(Schema.toStandardSchemaV1(ServerErrorCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
