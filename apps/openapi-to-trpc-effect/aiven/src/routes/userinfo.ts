import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserInfoGetResponseSchema } from '../components'

const t = initTRPC.create()

export const userinfoRouter = t.router({
  getUserinfo: t.procedure
    .output(Schema.toStandardSchemaV1(UserInfoGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
