import { t, type UnwrapSchema } from 'elysia'

export const ReplicationsModel = {
  GetReplicationsQuery: t.Object({
    orgID: t.String(),
    name: t.Optional(t.String()),
    remoteID: t.Optional(t.String()),
    localBucketID: t.Optional(t.String()),
  }),
  GetReplicationsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostReplicationQuery: t.Object({ validate: t.Optional(t.Boolean({ default: false })) }),
  PostReplicationHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetReplicationByIDParams: t.Object({ replicationID: t.String() }),
  GetReplicationByIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteReplicationByIDParams: t.Object({ replicationID: t.String() }),
  DeleteReplicationByIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchReplicationByIDParams: t.Object({ replicationID: t.String() }),
  PatchReplicationByIDQuery: t.Object({ validate: t.Optional(t.Boolean({ default: false })) }),
  PatchReplicationByIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostValidateReplicationByIDParams: t.Object({ replicationID: t.String() }),
  PostValidateReplicationByIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type ReplicationsModel = {
  [k in keyof typeof ReplicationsModel]: UnwrapSchema<(typeof ReplicationsModel)[k]>
}
