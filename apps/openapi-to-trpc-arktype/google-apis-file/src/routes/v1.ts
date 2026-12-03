import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptySchema,
  FileShareConfigSchema,
  ListBackupsResponseSchema,
  ListInstancesResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListSnapshotsResponseSchema,
  NetworkConfigSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'force?': 'boolean',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'createTime?': type('string').describe(
          'Output only. The time when the snapshot was created.',
        ),
        'description?': type('string').describe(
          'A description of the snapshot with 2048 characters or less. Requests with longer descriptions will be rejected.',
        ),
        'filesystemUsedBytes?': type('string').describe(
          'Output only. The amount of bytes needed to allocate a full copy of the snapshot content',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Resource labels to represent user provided metadata.',
        ),
        'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'READY' | 'DELETING'").describe(
          'Output only. The snapshot state.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'includeUnrevealedLocations?': 'boolean',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameOperations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCancel: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameRestore: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'fileShare?': type('string').describe(
          'Required. Name of the file share in the Filestore instance that the backup is being restored to.',
        ),
        'sourceBackup?': type('string').describe(
          'The resource name of the backup, in the format `projects/{project_number}/locations/{location_id}/backups/{backup_id}`.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameRevert: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'targetSnapshotId?': type('string').describe(
          "Required. The snapshot resource ID, in the format 'my-snapshot', where the specified ID is the {snapshot_id} of the fully qualified name like projects/{project_id}/locations/{location_id}/instances/{instance_id}/snapshots/{snapshot_id}",
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentBackups: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListBackupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentBackups: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'backupId?': 'string',
        'capacityGb?': type('string').describe(
          'Output only. Capacity of the source file share when the backup was created.',
        ),
        'createTime?': type('string').describe(
          'Output only. The time when the backup was created.',
        ),
        'description?': type('string').describe(
          'A description of the backup with 2048 characters or less. Requests with longer descriptions will be rejected.',
        ),
        'downloadBytes?': type('string').describe(
          'Output only. Amount of bytes that will be downloaded if the backup is restored. This may be different than storage bytes, since sequential backups of the same disk will share storage.',
        ),
        'kmsKey?': type('string').describe('Immutable. KMS key name used for data encryption.'),
        'labels?': type({ '[string]': 'string' }).describe(
          'Resource labels to represent user provided metadata.',
        ),
        'name?': type('string').describe(
          'Output only. The resource name of the backup, in the format `projects/{project_number}/locations/{location_id}/backups/{backup_id}`.',
        ),
        'satisfiesPzs?': type('boolean').describe('Output only. Reserved for future use.'),
        'sourceFileShare?': type('string').describe(
          'Name of the file share in the source Filestore instance that the backup is created from.',
        ),
        'sourceInstance?': type('string').describe(
          'The resource name of the source Filestore instance, in the format `projects/{project_number}/locations/{location_id}/instances/{instance_id}`, used to create this backup.',
        ),
        'sourceInstanceTier?': type(
          "'TIER_UNSPECIFIED' | 'STANDARD' | 'PREMIUM' | 'BASIC_HDD' | 'BASIC_SSD' | 'HIGH_SCALE_SSD' | 'ENTERPRISE'",
        ).describe(
          'Output only. The service tier of the source Filestore instance that this backup is created from.',
        ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'CREATING' | 'FINALIZING' | 'READY' | 'DELETING' | 'INVALID'",
        ).describe('Output only. The backup state.'),
        'storageBytes?': type('string').describe(
          'Output only. The size of the storage used by the backup. As backups share storage, this number is expected to change with backup creation/deletion.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentInstances: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentInstances: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'instanceId?': 'string',
        'createTime?': type('string').describe(
          'Output only. The time when the instance was created.',
        ),
        'description?': type('string').describe(
          'The description of the instance (2048 characters or less).',
        ),
        'etag?': type('string').describe(
          'Server-specified ETag for the instance resource to prevent simultaneous updates from overwriting each other.',
        ),
        'fileShares?': type(FileShareConfigSchema)
          .array()
          .describe(
            'File system shares on the instance. For this version, only a single file share is supported.',
          ),
        'kmsKeyName?': type('string').describe('KMS key name used for data encryption.'),
        'labels?': type({ '[string]': 'string' }).describe(
          'Resource labels to represent user provided metadata.',
        ),
        'name?': type('string').describe(
          'Output only. The resource name of the instance, in the format `projects/{project}/locations/{location}/instances/{instance}`.',
        ),
        'networks?': type(NetworkConfigSchema)
          .array()
          .describe(
            'VPC networks to which the instance is connected. For this version, only a single network is supported.',
          ),
        'satisfiesPzs?': type('boolean').describe('Output only. Reserved for future use.'),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'CREATING' | 'READY' | 'REPAIRING' | 'DELETING' | 'ERROR' | 'RESTORING' | 'SUSPENDED' | 'SUSPENDING' | 'RESUMING' | 'REVERTING'",
        ).describe('Output only. The instance state.'),
        'statusMessage?': type('string').describe(
          'Output only. Additional information about the instance state, if available.',
        ),
        'suspensionReasons?': type("'SUSPENSION_REASON_UNSPECIFIED' | 'KMS_KEY_ISSUE'")
          .array()
          .describe(
            'Output only. Field indicates all the reasons the instance is in "SUSPENDED" state.',
          ),
        'tier?': type(
          "'TIER_UNSPECIFIED' | 'STANDARD' | 'PREMIUM' | 'BASIC_HDD' | 'BASIC_SSD' | 'HIGH_SCALE_SSD' | 'ENTERPRISE'",
        ).describe('The service tier of the instance.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSnapshots: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListSnapshotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSnapshots: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'snapshotId?': 'string',
        'createTime?': type('string').describe(
          'Output only. The time when the snapshot was created.',
        ),
        'description?': type('string').describe(
          'A description of the snapshot with 2048 characters or less. Requests with longer descriptions will be rejected.',
        ),
        'filesystemUsedBytes?': type('string').describe(
          'Output only. The amount of bytes needed to allocate a full copy of the snapshot content',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Resource labels to represent user provided metadata.',
        ),
        'name?': type('string').describe(
          'Output only. The resource name of the snapshot, in the format `projects/{project_id}/locations/{location_id}/instances/{instance_id}/snapshots/{snapshot_id}`.',
        ),
        'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'READY' | 'DELETING'").describe(
          'Output only. The snapshot state.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
