import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RigErrorSchema, RigInstanceSchema, RigSchema } from '../components'

const t = initTRPC.create()

export const clustersRouter = t.router({
  getClustersClusterIDRigs: t.procedure
    .input(type({ clusterID: 'string.uuid' }))
    .output(type(RigSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClustersClusterIDRigsRigIDCapacity: t.procedure
    .input(
      type({
        clusterID: 'string.uuid',
        rigID: 'string',
        desired: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        ).describe('Absolute desired number of instances in the rig'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIDRigsInstancesInstanceID: t.procedure
    .input(type({ clusterID: 'string.uuid', instanceID: 'string', decrementDesired: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIDRigsRigIDInstances: t.procedure
    .input(type({ clusterID: 'string.uuid', rigID: 'string' }))
    .output(type(RigInstanceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIDRigsRigIDErrors: t.procedure
    .input(
      type({
        clusterID: 'string.uuid',
        rigID: 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
      }),
    )
    .output(type(RigErrorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
