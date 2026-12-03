import { initTRPC, TRPCError } from '@trpc/server'
import { OidcUserInfoSchema } from '../components'

const t = initTRPC.create()

export const userinfoRouter = t.router({
  getUserinfo: t.procedure.output(OidcUserInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
