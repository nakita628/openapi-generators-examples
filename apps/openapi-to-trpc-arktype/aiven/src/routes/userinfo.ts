import { initTRPC, TRPCError } from '@trpc/server'
import { UserInfoGetResponseSchema } from '../components'

const t = initTRPC.create()

export const userinfoRouter = t.router({
  getUserinfo: t.procedure.output(UserInfoGetResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
