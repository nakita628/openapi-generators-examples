import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const leaveChannelRouter = t.router({
  postLeaveChannel: t.procedure.input(Schema.toStandardSchemaV1(Schema.Struct({}))).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
