import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const getFollowingRouter = t.router({
  postGetFollowing: t.procedure.input(Schema.toStandardSchemaV1(Schema.Struct({}))).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
