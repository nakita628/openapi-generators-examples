import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const sksClusterVersionRouter = t.router({
  getSksClusterVersion: t.procedure
    .input(type({ 'include-deprecated?': 'string' }))
    .output(type({ 'sks-cluster-versions?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
