import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ClusterRequestSchema, ClusterResponseSchema, JobIdSchema } from '../components'

const t = initTRPC.create()

export const clusterRouter = t.router({
  postCluster: t.procedure
    .input(ClusterRequestSchema)
    .output(ClusterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterCalculate: t.procedure
    .input(ClusterRequestSchema)
    .output(JobIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterSolutionJobId: t.procedure
    .input(type({ jobId: 'string' }))
    .output(ClusterResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
