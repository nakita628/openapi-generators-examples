import { Elysia, t } from 'elysia'
import {
  BucketMetadataManifestSchema,
  BucketShardMappingSchema,
  BucketShardMappingsSchema,
  ErrorSchema,
  RestoredBucketMappingsSchema,
  RetentionPolicyManifestSchema,
  RetentionPolicyManifestsSchema,
  ShardGroupManifestSchema,
  ShardGroupManifestsSchema,
  ShardManifestSchema,
  ShardManifestsSchema,
  ShardOwnerSchema,
  ShardOwnersSchema,
  SubscriptionManifestSchema,
  SubscriptionManifestsSchema,
} from '../../components/schemas'
import { RestoreModel } from './model'

export const restore = new Elysia()
  .model({
    BucketMetadataManifest: BucketMetadataManifestSchema,
    BucketShardMapping: BucketShardMappingSchema,
    BucketShardMappings: BucketShardMappingsSchema,
    Error: ErrorSchema,
    RestoredBucketMappings: RestoredBucketMappingsSchema,
    RetentionPolicyManifest: RetentionPolicyManifestSchema,
    RetentionPolicyManifests: RetentionPolicyManifestsSchema,
    ShardGroupManifest: ShardGroupManifestSchema,
    ShardGroupManifests: ShardGroupManifestsSchema,
    ShardManifest: ShardManifestSchema,
    ShardManifests: ShardManifestsSchema,
    ShardOwner: ShardOwnerSchema,
    ShardOwners: ShardOwnersSchema,
    SubscriptionManifest: SubscriptionManifestSchema,
    SubscriptionManifests: SubscriptionManifestsSchema,
  })
  .post('/restore/kv', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: RestoreModel.PostRestoreKVHeaders,
    response: { 200: RestoreModel.PostRestoreKVResponse200, 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Restore'],
      summary: 'Overwrite the embedded KV store on the server with a backed-up snapshot.',
      operationId: 'PostRestoreKV',
    },
  })
  .post('/restore/sql', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: RestoreModel.PostRestoreSQLHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Restore'],
      summary: 'Overwrite the embedded SQL store on the server with a backed-up snapshot.',
      operationId: 'PostRestoreSQL',
    },
  })
  .post('/restore/bucket/:bucketID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestoreModel.PostRestoreBucketIDParams,
    headers: RestoreModel.PostRestoreBucketIDHeaders,
    response: { 200: RestoreModel.PostRestoreBucketIDResponse200, default: 'Error' },
    detail: {
      tags: ['Restore'],
      summary: 'Overwrite storage metadata for a bucket with shard info from a backup.',
      operationId: 'PostRestoreBucketID',
    },
  })
  .post('/restore/bucketMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RestoreModel.PostRestoreBucketMetadataHeaders,
    body: 'BucketMetadataManifest',
    response: { 201: 'RestoredBucketMappings', default: 'Error' },
    detail: {
      tags: ['Restore'],
      summary: 'Create a new bucket pre-seeded with shard info from a backup.',
      operationId: 'PostRestoreBucketMetadata',
    },
  })
  .post('/restore/shards/:shardID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestoreModel.PostRestoreShardIdParams,
    headers: RestoreModel.PostRestoreShardIdHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Restore'],
      summary: 'Restore a TSM snapshot into a shard.',
      operationId: 'PostRestoreShardId',
    },
  })
