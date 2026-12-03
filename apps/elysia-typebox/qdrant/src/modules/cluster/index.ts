import { Elysia } from 'elysia'
import {
  ClusterStatusSchema,
  ConsensusThreadStatusSchema,
  DistributedClusterTelemetrySchema,
  DistributedCollectionTelemetrySchema,
  DistributedPeerDetailsSchema,
  DistributedPeerInfoSchema,
  DistributedReplicaTelemetrySchema,
  DistributedShardTelemetrySchema,
  DistributedTelemetryDataSchema,
  ErrorResponseSchema,
  HardwareUsageSchema,
  InferenceUsageSchema,
  MessageSendErrorsSchema,
  ModelUsageSchema,
  PartialSnapshotTelemetrySchema,
  PeerInfoSchema,
  RaftInfoSchema,
  ReplicaStateSchema,
  ReshardingDirectionSchema,
  ReshardingInfoSchema,
  ShardCleanStatusFailedTelemetrySchema,
  ShardCleanStatusProgressTelemetrySchema,
  ShardCleanStatusTelemetrySchema,
  ShardKeySchema,
  ShardStatusSchema,
  ShardTransferInfoSchema,
  ShardTransferMethodSchema,
  StateRoleSchema,
  UsageSchema,
} from '../../components/schemas'
import { ClusterModel } from './model'

export const cluster = new Elysia()
  .model({
    ClusterStatus: ClusterStatusSchema,
    ConsensusThreadStatus: ConsensusThreadStatusSchema,
    DistributedClusterTelemetry: DistributedClusterTelemetrySchema,
    DistributedCollectionTelemetry: DistributedCollectionTelemetrySchema,
    DistributedPeerDetails: DistributedPeerDetailsSchema,
    DistributedPeerInfo: DistributedPeerInfoSchema,
    DistributedReplicaTelemetry: DistributedReplicaTelemetrySchema,
    DistributedShardTelemetry: DistributedShardTelemetrySchema,
    DistributedTelemetryData: DistributedTelemetryDataSchema,
    ErrorResponse: ErrorResponseSchema,
    HardwareUsage: HardwareUsageSchema,
    InferenceUsage: InferenceUsageSchema,
    MessageSendErrors: MessageSendErrorsSchema,
    ModelUsage: ModelUsageSchema,
    PartialSnapshotTelemetry: PartialSnapshotTelemetrySchema,
    PeerInfo: PeerInfoSchema,
    RaftInfo: RaftInfoSchema,
    ReplicaState: ReplicaStateSchema,
    ReshardingDirection: ReshardingDirectionSchema,
    ReshardingInfo: ReshardingInfoSchema,
    ShardCleanStatusFailedTelemetry: ShardCleanStatusFailedTelemetrySchema,
    ShardCleanStatusProgressTelemetry: ShardCleanStatusProgressTelemetrySchema,
    ShardCleanStatusTelemetry: ShardCleanStatusTelemetrySchema,
    ShardKey: ShardKeySchema,
    ShardStatus: ShardStatusSchema,
    ShardTransferInfo: ShardTransferInfoSchema,
    ShardTransferMethod: ShardTransferMethodSchema,
    StateRole: StateRoleSchema,
    Usage: UsageSchema,
  })
  .get('/cluster', () => { throw new Error('Not implemented') }, {
    response: {
      200: ClusterModel.cluster_statusResponse200,
      default: 'ErrorResponse',
      '4XX': 'ErrorResponse',
    },
    detail: {
      tags: ['Distributed'],
      summary: 'Get cluster status info',
      description: 'Get information about the current state and composition of the cluster',
      operationId: 'cluster_status',
    },
  })
  .get('/cluster/telemetry', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClusterModel.cluster_telemetryQuery,
    response: {
      200: ClusterModel.cluster_telemetryResponse200,
      default: 'ErrorResponse',
      '4XX': 'ErrorResponse',
    },
    detail: {
      tags: ['Distributed'],
      summary: 'Collect cluster telemetry data',
      description:
        'Get telemetry data, from the point of view of the cluster. This includes peers info, collections info, shard transfers, and resharding status',
      operationId: 'cluster_telemetry',
    },
  })
  .post('/cluster/recover', () => { throw new Error('Not implemented') }, {
    response: {
      200: ClusterModel.recover_current_peerResponse200,
      default: 'ErrorResponse',
      '4XX': 'ErrorResponse',
    },
    detail: {
      tags: ['Distributed'],
      summary: 'Tries to recover current peer Raft state.',
      operationId: 'recover_current_peer',
    },
  })
  .delete('/cluster/peer/:peer_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClusterModel.remove_peerParams,
    query: ClusterModel.remove_peerQuery,
    response: {
      200: ClusterModel.remove_peerResponse200,
      default: 'ErrorResponse',
      '4XX': 'ErrorResponse',
    },
    detail: {
      tags: ['Distributed'],
      summary: 'Remove peer from the cluster',
      description:
        'Tries to remove peer from the cluster. Will return an error if peer has shards on it.',
      operationId: 'remove_peer',
    },
  })
