import { t, type UnwrapSchema } from 'elysia'
import { RigSchema, RigErrorSchema, RigInstanceSchema } from '../../components/schemas'

export const ClustersModel = {
  getClustersByClusterIDRigsParams: t.Object({ clusterID: t.String({ format: 'uuid' }) }),
  getClustersByClusterIDRigsResponse200: t.Array(RigSchema),
  putClustersByClusterIDRigsByRigIDCapacityParams: t.Object({
    clusterID: t.String({ format: 'uuid' }),
    rigID: t.String(),
  }),
  deleteClustersByClusterIDRigsInstancesByInstanceIDParams: t.Object({
    clusterID: t.String({ format: 'uuid' }),
    instanceID: t.String(),
  }),
  deleteClustersByClusterIDRigsInstancesByInstanceIDQuery: t.Object({
    decrementDesired: t.Boolean(),
  }),
  getClustersByClusterIDRigsByRigIDInstancesParams: t.Object({
    clusterID: t.String({ format: 'uuid' }),
    rigID: t.String(),
  }),
  getClustersByClusterIDRigsByRigIDInstancesResponse200: t.Array(RigInstanceSchema),
  getClustersByClusterIDRigsByRigIDErrorsParams: t.Object({
    clusterID: t.String({ format: 'uuid' }),
    rigID: t.String(),
  }),
  getClustersByClusterIDRigsByRigIDErrorsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 50, default: 20 })),
  }),
  getClustersByClusterIDRigsByRigIDErrorsResponse200: t.Array(RigErrorSchema),
} as const

export type ClustersModel = {
  [k in keyof typeof ClustersModel]: UnwrapSchema<(typeof ClustersModel)[k]>
}
