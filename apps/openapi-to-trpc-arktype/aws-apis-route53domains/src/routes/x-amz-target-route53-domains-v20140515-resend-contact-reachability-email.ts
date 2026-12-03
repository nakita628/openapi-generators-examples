import { initTRPC, TRPCError } from '@trpc/server'
import {
  ResendContactReachabilityEmailRequestSchema,
  ResendContactReachabilityEmailResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmailRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmail: t.procedure
    .input(ResendContactReachabilityEmailRequestSchema)
    .output(ResendContactReachabilityEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
