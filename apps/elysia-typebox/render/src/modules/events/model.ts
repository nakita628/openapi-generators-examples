import { t, type UnwrapSchema } from 'elysia'

export const EventsModel = {
  retrieveEventParams: t.Object({
    eventId: t.String({ pattern: '^evt-[0-9a-z]{20}$', example: 'evt-cph1rs3idesc73a2b2mg' }),
  }),
  retrieveEventResponse200: t.Object({
    id: t.Unknown(),
    timestamp: t.Date(),
    serviceId: t.String(),
    type: t.UnionEnum(
      [
        'artifact_fetch_failed',
        'artifact_source_changed',
        'autoscaling_config_changed',
        'autoscaling_ended',
        'autoscaling_started',
        'branch_deleted',
        'build_ended',
        'build_started',
        'commit_ignored',
        'cron_job_run_ended',
        'cron_job_run_started',
        'deploy_ended',
        'deploy_started',
        'disk_created',
        'disk_updated',
        'disk_deleted',
        'disk_snapshot_restored',
        'image_pull_failed',
        'instance_count_changed',
        'job_run_ended',
        'maintenance_mode_enabled',
        'maintenance_mode_uri_updated',
        'maintenance_ended',
        'maintenance_started',
        'pipeline_minutes_exhausted',
        'plan_changed',
        'pre_deploy_ended',
        'pre_deploy_started',
        'server_available',
        'server_failed',
        'server_hardware_failure',
        'server_restarted',
        'service_resumed',
        'service_suspended',
        'zero_downtime_redeploy_ended',
        'zero_downtime_redeploy_started',
        'edge_cache_enabled',
        'edge_cache_disabled',
        'edge_cache_purged',
        'auto_deploy_disabled',
        'auto_deploy_enabled',
        'postgres_available',
        'postgres_backup_completed',
        'postgres_backup_failed',
        'postgres_backup_started',
        'postgres_cluster_leader_changed',
        'postgres_connection_pool_changed',
        'postgres_connection_pool_enabled_changed',
        'postgres_created',
        'postgres_disk_size_changed',
        'postgres_disk_autoscaling_enabled_changed',
        'postgres_ha_status_changed',
        'postgres_restarted',
        'postgres_unavailable',
        'postgres_upgrade_failed',
        'postgres_upgrade_started',
        'postgres_upgrade_succeeded',
        'postgres_restore_failed',
        'postgres_restore_succeeded',
        'postgres_read_replicas_changed',
        'postgres_pitr_checkpoint_started',
        'postgres_pitr_checkpoint_failed',
        'postgres_pitr_checkpoint_completed',
        'postgres_read_replica_stale',
        'postgres_wal_archive_failed',
        'key_value_available',
        'key_value_config_restart',
        'key_value_unhealthy',
      ],
      { default: undefined },
    ),
    details: t.Union([
      t.Union(
        [
          t.Object(
            {
              buildId: t.String({
                description: 'The build published by the build source that could not be fetched.',
              }),
              message: t.String(),
            },
            { title: 'Artifact Fetch Failed' },
          ),
          t.Object(
            {
              fromBuildSourceId: t.Optional(
                t.String({
                  description:
                    'The previously linked build source. Absent when the service was newly attached.',
                }),
              ),
              toBuildSourceId: t.Optional(
                t.String({
                  description:
                    'The newly linked build source. Absent when the service was detached.',
                }),
              ),
            },
            { title: 'Artifact Source Changed' },
          ),
          t.Object(
            { fromConfig: t.Optional(t.Unknown()), toConfig: t.Unknown() },
            { title: 'Autoscaling Config Changed' },
          ),
          t.Object(
            {
              fromInstances: t.Integer({ maximum: 9007199254740991 }),
              toInstances: t.Integer({ maximum: 9007199254740991 }),
            },
            { title: 'Autoscaling Ended' },
          ),
          t.Object(
            {
              fromInstances: t.Integer({ maximum: 9007199254740991 }),
              toInstances: t.Integer({ maximum: 9007199254740991 }),
              currentCPU: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              targetCPU: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              currentMemory: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              targetMemory: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            },
            { title: 'Autoscaling Started' },
          ),
          t.Object(
            { deletedBranch: t.String(), newBranch: t.String() },
            { title: 'Branch Deleted' },
          ),
          t.Object(
            {
              buildId: t.String(),
              buildStatus: t.UnionEnum(['succeeded', 'failed', 'canceled'], { default: undefined }),
              reason: t.Object({
                buildFailed: t.Optional(t.Unknown()),
                newBuild: t.Optional(t.Object({ id: t.String() })),
                newDeploy: t.Optional(t.Unknown()),
                failure: t.Optional(t.Unknown()),
              }),
              status: t.Integer({ maximum: 9007199254740991, deprecated: true }),
            },
            { title: 'Build Ended' },
          ),
          t.Object(
            {
              buildId: t.String(),
              trigger: t.Object({
                firstBuild: t.Boolean({ description: 'Deploy was triggered by service creation' }),
                envUpdated: t.Boolean({
                  description: 'Deploy was triggered by an environment update',
                }),
                manual: t.Boolean({
                  description: 'Deploy was triggered manually from the dashboard',
                }),
                user: t.Optional(t.Unknown()),
                updatedProperty: t.Optional(
                  t.String({ description: 'Updated property that triggered the deploy' }),
                ),
                newCommit: t.Optional(
                  t.String({ description: 'Commit that triggered the deploy' }),
                ),
                deployedByRender: t.Boolean({ description: 'Deploy was triggered by Render' }),
                clearCache: t.Boolean({
                  description: 'Whether the cache was cleared for the deploy',
                }),
                rollback: t.Boolean({
                  description: 'Whether the deploy was triggered by a rollback',
                }),
                rollbackTargetDeployId: t.Optional(
                  t.String({ description: 'Deploy ID that was rolled back to' }),
                ),
              }),
            },
            { title: 'Build Started' },
          ),
          t.Object(
            {
              id: t.String({ description: 'the commit id' }),
              url: t.String({ description: 'the commit url' }),
            },
            { title: 'Commit Ignored' },
          ),
          t.Object(
            {
              cronJobRunId: t.String(),
              status: t.UnionEnum(['canceled', 'pending', 'successful', 'unsuccessful'], {
                default: undefined,
              }),
              reason: t.Optional(
                t.Object({
                  evicted: t.Boolean(),
                  evictionReason: t.Optional(
                    t.String({ description: 'Details about why the application was evicted.' }),
                  ),
                  nonZeroExit: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'If present, the application exited with the specified non-zero status.',
                    }),
                  ),
                  earlyExit: t.Optional(
                    t.Boolean({
                      description:
                        'If true, the application exited early. Services besides cron jobs should not exit unless receiving a `SIGTERM` signal from Render.',
                    }),
                  ),
                  oomKilled: t.Optional(t.Object({ memoryLimit: t.String() })),
                  timedOutSeconds: t.Optional(
                    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                  ),
                  unhealthy: t.Optional(t.String()),
                  timedOutReason: t.Optional(t.String()),
                }),
              ),
              user: t.Optional(
                t.Object(
                  { id: t.String(), email: t.String() },
                  { description: 'User who triggered the action' },
                ),
              ),
            },
            { title: 'Cron Job Run Ended' },
          ),
          t.Object({ cronJobRunId: t.String() }, { title: 'Cron Job Run Started' }),
          t.Object(
            {
              deployId: t.String(),
              reason: t.Unknown(),
              deployStatus: t.Unknown(),
              status: t.Integer({ maximum: 9007199254740991, deprecated: true }),
              buildId: t.Optional(
                t.String({
                  description:
                    "Set when the deploy shipped a build published by the service's linked build source.",
                }),
              ),
            },
            { title: 'Deploy Ended' },
          ),
          t.Object(
            {
              deployId: t.String(),
              trigger: t.Unknown(),
              buildId: t.Optional(
                t.String({
                  description:
                    "Set when the deploy ships a build published by the service's linked build source.",
                }),
              ),
            },
            { title: 'Deploy Started' },
          ),
          t.Object(
            { diskId: t.Unknown(), sizeGB: t.Integer({ maximum: 9007199254740991 }) },
            { title: 'Disk Created' },
          ),
          t.Object(
            {
              diskId: t.Unknown(),
              fromSizeGB: t.Integer({ maximum: 9007199254740991 }),
              toSizeGB: t.Integer({ maximum: 9007199254740991 }),
            },
            { title: 'Disk Updated' },
          ),
          t.Object({ diskId: t.Unknown() }, { title: 'Disk Deleted' }),
          t.Object(
            {
              diskId: t.Unknown(),
              instanceId: t.Optional(
                t.String({
                  description:
                    'The instance whose disk was restored, when the restore named one. A service instance ID, or the service ID for an older single disk.',
                }),
              ),
              snapshotCreatedAt: t.Optional(
                t.Date({ description: 'When the restored snapshot was taken' }),
              ),
              triggeredByUser: t.Union([t.String(), t.Null()]),
            },
            { title: 'Disk Snapshot Restored' },
          ),
          t.Object(
            {
              diskId: t.Unknown(),
              diskName: t.String(),
              mountPath: t.String(),
              usagePercent: t.Number({ format: 'double' }),
              thresholdPercent: t.Number({ format: 'double' }),
            },
            { title: 'Service Disk Usage High' },
          ),
          t.Object(
            {
              diskId: t.Unknown(),
              diskName: t.String(),
              mountPath: t.String(),
              usagePercent: t.Number({ format: 'double' }),
              thresholdPercent: t.Number({ format: 'double' }),
            },
            { title: 'Service Disk Usage Recovered' },
          ),
          t.Object({ message: t.String(), imageURL: t.String() }, { title: 'Image Pull Failed' }),
          t.Object({ deployId: t.String() }, { title: 'Initial Deploy Hook Started' }),
          t.Object({ deployId: t.String() }, { title: 'Initial Deploy Hook Ended' }),
          t.Object(
            {
              fromInstances: t.Integer({ maximum: 9007199254740991 }),
              toInstances: t.Integer({ maximum: 9007199254740991 }),
            },
            { title: 'Instance Count Changed' },
          ),
          t.Object(
            { jobId: t.Unknown(), status: t.Unknown(), reason: t.Optional(t.Unknown()) },
            { title: 'Job Run Ended' },
          ),
          t.Object({ enabled: t.Boolean() }, { title: 'Maintenance Mode Enabled' }),
          t.Object(
            { fromURI: t.String(), toURI: t.String() },
            { title: 'Maintenance Mode URI Updated' },
          ),
          t.Object({}, { title: 'Maintenance Ended' }),
          t.Object(
            {
              trigger: t.Object({
                user: t.Optional(t.Unknown()),
                manual: t.Boolean({ description: 'Maintenance was triggered manually' }),
                startedByRender: t.Boolean({ description: 'Maintenance was triggered by Render' }),
              }),
            },
            { title: 'Maintenance Started' },
          ),
          t.Object(
            { buildId: t.String(), trigger: t.Unknown() },
            { title: 'Pipeline Minutes Exhausted' },
          ),
          t.Object({ from: t.String(), to: t.String() }, { title: 'Instance Type Changed' }),
          t.Object(
            {
              deployCommandExecutionId: t.String(),
              deployId: t.String(),
              preDeployStatus: t.Unknown(),
              reason: t.Unknown(),
              status: t.Integer({ maximum: 9007199254740991, deprecated: true }),
            },
            { title: 'Pre Deploy Ended' },
          ),
          t.Object(
            { deployCommandExecutionId: t.String(), deployId: t.String() },
            { title: 'Pre Deploy Started' },
          ),
          t.Object({}, { title: 'Server Available' }),
          t.Object(
            {
              instanceID: t.Optional(
                t.String({
                  pattern: '^srv-[0-9a-z]{20}-[0-9a-z]{5}$',
                  example: 'srv-d0cjkelq67qs70c2pugg-sbpkm',
                }),
              ),
              reason: t.Optional(t.Unknown()),
            },
            { title: 'Server Failed' },
          ),
          t.Object({}, { title: 'Server Hardware Failure' }),
          t.Object(
            { triggeredByUser: t.Union([t.String(), t.Null()]) },
            { title: 'Server Restarted' },
          ),
          t.Object({}, { title: 'Service Resumed' }),
          t.Object({}, { title: 'Service Suspended' }),
          t.Object(
            { actor: t.String(), suspendedByUser: t.Optional(t.Unknown()) },
            { title: 'Suspender Added' },
          ),
          t.Object(
            { actor: t.String(), resumedByUser: t.Optional(t.Unknown()) },
            { title: 'Suspender Removed' },
          ),
          t.Object({}, { title: 'Zero Downtime Redeploy Ended' }),
          t.Object({ trigger: t.String() }, { title: 'Zero Downtime Redeploy Started' }),
          t.Object(
            {
              trigger: t.Object({
                manual: t.Boolean({
                  description: 'Edge Cache change was triggered manually from the dashboard',
                }),
                user: t.Optional(t.Unknown()),
                system: t.Boolean({ description: 'Edge Cache Change was triggered by Render' }),
              }),
            },
            { title: 'Edge Cache Disabled' },
          ),
          t.Object({ trigger: t.Unknown() }, { title: 'Edge Cache Enabled' }),
          t.Object({ trigger: t.Unknown() }, { title: 'Edge Cache Purged' }),
          t.Object(
            {
              reason: t.String({
                description:
                  'Why auto-deploy was disabled (manual_deploy, rollback, or setting_change)',
              }),
              fromTrigger: t.Optional(t.Unknown()),
            },
            { title: 'Auto Deploy Disabled' },
          ),
          t.Object({ newTrigger: t.Optional(t.Unknown()) }, { title: 'Auto Deploy Enabled' }),
        ],
        { title: 'Service Event Details' },
      ),
      t.Union(
        [
          t.Object({}, { title: 'Postgres Available' }),
          t.Object({}, { title: 'Postgres Backup Completed' }),
          t.Object({}, { title: 'Postgres Backup Failed' }),
          t.Object({}, { title: 'Postgres Backup Started' }),
          t.Object(
            { leaderId: t.Optional(t.String()) },
            { title: 'Postgres Cluster Leader Changed' },
          ),
          t.Object(
            { user: t.Optional(t.Unknown()), from: t.String(), to: t.String() },
            { title: 'Postgres Connection Pool Changed' },
          ),
          t.Object(
            { user: t.Optional(t.Unknown()), enabled: t.Boolean() },
            { title: 'Postgres Connection Pool Enabled Changed' },
          ),
          t.Object({ user: t.Optional(t.Unknown()) }, { title: 'Postgres Created' }),
          t.Object(
            {
              user: t.Optional(t.Unknown()),
              fromDiskSize: t.Integer({ maximum: 9007199254740991 }),
              toDiskSize: t.Integer({ maximum: 9007199254740991 }),
            },
            { title: 'Postgres Disk Size Changed' },
          ),
          t.Object(
            { fromStatus: t.String(), toStatus: t.String() },
            { title: 'Postgres HA Status Changed' },
          ),
          t.Object(
            {
              fromReplicas: t.Integer({ maximum: 9007199254740991 }),
              toReplicas: t.Integer({ maximum: 9007199254740991 }),
            },
            { title: 'Postgres Read Replicas Changed' },
          ),
          t.Object({ user: t.Optional(t.Unknown()) }, { title: 'Postgres Restarted' }),
          t.Object({}, { title: 'Postgres Unavailable' }),
          t.Object(
            { fromVersion: t.String(), toVersion: t.String() },
            { title: 'Postgres Upgrade Failed' },
          ),
          t.Object(
            { user: t.Optional(t.Unknown()), fromVersion: t.String(), toVersion: t.String() },
            { title: 'Postgres Upgrade Started' },
          ),
          t.Object(
            { fromVersion: t.String(), toVersion: t.String() },
            { title: 'Postgres Upgrade Succeeded' },
          ),
          t.Object({}, { title: 'Postgres PITR Checkpoint Started' }),
          t.Object({}, { title: 'Postgres PITR Checkpoint Failed' }),
          t.Object({}, { title: 'Postgres PITR Checkpoint Completed' }),
          t.Object({}, { title: 'Postgres Read Replica Stale' }),
        ],
        { title: 'Postgres Event Details' },
      ),
      t.Union(
        [
          t.Object({}, { title: 'Key Value Available' }),
          t.Object(
            { reason: t.String(), message: t.String() },
            { title: 'Key Value Config Restart' },
          ),
          t.Object({}, { title: 'Key Value Unhealthy' }),
        ],
        { title: 'Key Value Event Details' },
      ),
    ]),
  }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
