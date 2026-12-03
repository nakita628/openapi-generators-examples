import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ClusterRemoteInfoClusterRemoteInfoSchema } from '../components'

const t = initTRPC.create()

export const remoteRouter = t.router({
  getRemoteInfo: t.procedure
    .output(type({ '[string]': ClusterRemoteInfoClusterRemoteInfoSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
