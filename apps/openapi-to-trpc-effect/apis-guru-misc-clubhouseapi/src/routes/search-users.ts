import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const searchUsersRouter = t.router({
  postSearchUsers: t.procedure.input(Schema.toStandardSchemaV1(Schema.Struct({}))).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
