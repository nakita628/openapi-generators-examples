import { initTRPC, TRPCError } from '@trpc/server'
import { IpAllowlistSchema } from '../components'

const t = initTRPC.create()

export const ipAllowlistRouter = t.router({
  getIpAllowlist: t.procedure.output(IpAllowlistSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIpAllowlist: t.procedure
    .input(IpAllowlistSchema)
    .output(IpAllowlistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
