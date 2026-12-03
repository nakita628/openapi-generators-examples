import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _403ForbiddenResponse,
  _404NotFoundResponse,
  _406NotAcceptableResponse,
  _410GoneResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

export const eventsHandler = new Hono().get(
  '/events/:eventId',
  describeRoute({
    summary: 'Retrieve event',
    description: 'Retrieve the details of a particular event\n',
    operationId: 'retrieve-event',
    tags: ['Events'],
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                id: Paths1events1EventIdParameters0Schema,
                timestamp: z.iso.datetime({ offset: true }),
                serviceId: z.string(),
                type: z.enum([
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
                ]),
                details: z.xor([
                  z.xor([
                    z.object({
                      buildId: z
                        .string()
                        .meta({
                          description:
                            'The build published by the build source that could not be fetched.',
                        }),
                      message: z.string(),
                    }),
                    z.object({
                      fromBuildSourceId: z
                        .string()
                        .meta({
                          description:
                            'The previously linked build source. Absent when the service was newly attached.',
                        })
                        .exactOptional(),
                      toBuildSourceId: z
                        .string()
                        .meta({
                          description:
                            'The newly linked build source. Absent when the service was detached.',
                        })
                        .exactOptional(),
                    }),
                    z.object({
                      fromConfig:
                        Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema.exactOptional(),
                      toConfig:
                        Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
                    }),
                    z.object({ fromInstances: z.int(), toInstances: z.int() }),
                    z.object({
                      fromInstances: z.int(),
                      toInstances: z.int(),
                      currentCPU: z.int().exactOptional(),
                      targetCPU: z.int().exactOptional(),
                      currentMemory: z.int().exactOptional(),
                      targetMemory: z.int().exactOptional(),
                    }),
                    z.object({ deletedBranch: z.string(), newBranch: z.string() }),
                    z.object({
                      buildId: z.string(),
                      buildStatus: z.enum(['succeeded', 'failed', 'canceled']),
                      reason: z.object({
                        buildFailed: z
                          .lazy(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
                          )
                          .exactOptional(),
                        newBuild: z.object({ id: z.string() }).exactOptional(),
                        newDeploy: z
                          .lazy(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
                          )
                          .exactOptional(),
                        failure: z
                          .lazy(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                          )
                          .exactOptional(),
                      }),
                      status: z.int().meta({ deprecated: true }),
                    }),
                    z.object({
                      buildId: z.string(),
                      trigger: z.object({
                        firstBuild: z
                          .boolean()
                          .meta({ description: 'Deploy was triggered by service creation' }),
                        envUpdated: z
                          .boolean()
                          .meta({ description: 'Deploy was triggered by an environment update' }),
                        manual: z
                          .boolean()
                          .meta({
                            description: 'Deploy was triggered manually from the dashboard',
                          }),
                        user: z
                          .lazy(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                          )
                          .exactOptional(),
                        updatedProperty: z
                          .string()
                          .meta({ description: 'Updated property that triggered the deploy' })
                          .exactOptional(),
                        newCommit: z
                          .string()
                          .meta({ description: 'Commit that triggered the deploy' })
                          .exactOptional(),
                        deployedByRender: z
                          .boolean()
                          .meta({ description: 'Deploy was triggered by Render' }),
                        clearCache: z
                          .boolean()
                          .meta({ description: 'Whether the cache was cleared for the deploy' }),
                        rollback: z
                          .boolean()
                          .meta({ description: 'Whether the deploy was triggered by a rollback' }),
                        rollbackTargetDeployId: z
                          .string()
                          .meta({ description: 'Deploy ID that was rolled back to' })
                          .exactOptional(),
                      }),
                    }),
                    z.object({
                      id: z.string().meta({ description: 'the commit id' }),
                      url: z.string().meta({ description: 'the commit url' }),
                    }),
                    z.object({
                      cronJobRunId: z.string(),
                      status: z.enum(['canceled', 'pending', 'successful', 'unsuccessful']),
                      reason: z
                        .object({
                          evicted: z.boolean(),
                          evictionReason: z
                            .string()
                            .meta({ description: 'Details about why the application was evicted.' })
                            .exactOptional(),
                          nonZeroExit: z
                            .int()
                            .meta({
                              description:
                                'If present, the application exited with the specified non-zero status.',
                            })
                            .exactOptional(),
                          earlyExit: z
                            .boolean()
                            .meta({
                              description:
                                'If true, the application exited early. Services besides cron jobs should not exit unless receiving a `SIGTERM` signal from Render.',
                            })
                            .exactOptional(),
                          oomKilled: z.object({ memoryLimit: z.string() }).exactOptional(),
                          timedOutSeconds: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .exactOptional(),
                          unhealthy: z.string().exactOptional(),
                          timedOutReason: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      user: z
                        .object({ id: z.string(), email: z.string() })
                        .meta({ description: 'User who triggered the action' })
                        .exactOptional(),
                    }),
                    z.object({ cronJobRunId: z.string() }),
                    z.object({
                      deployId: z.string(),
                      reason: z.lazy(
                        () =>
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
                      ),
                      deployStatus: z.lazy(
                        () =>
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
                      ),
                      status: z.int().meta({ deprecated: true }),
                      buildId: z
                        .string()
                        .meta({
                          description:
                            "Set when the deploy shipped a build published by the service's linked build source.",
                        })
                        .exactOptional(),
                    }),
                    z.object({
                      deployId: z.string(),
                      trigger: z.lazy(
                        () =>
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
                      ),
                      buildId: z
                        .string()
                        .meta({
                          description:
                            "Set when the deploy ships a build published by the service's linked build source.",
                        })
                        .exactOptional(),
                    }),
                    z.object({ diskId: Paths1disks1DiskIdParameters0Schema, sizeGB: z.int() }),
                    z.object({
                      diskId: Paths1disks1DiskIdParameters0Schema,
                      fromSizeGB: z.int(),
                      toSizeGB: z.int(),
                    }),
                    z.object({ diskId: Paths1disks1DiskIdParameters0Schema }),
                    z.object({
                      diskId: Paths1disks1DiskIdParameters0Schema,
                      instanceId: z
                        .string()
                        .meta({
                          description:
                            'The instance whose disk was restored, when the restore named one. A service instance ID, or the service ID for an older single disk.',
                        })
                        .exactOptional(),
                      snapshotCreatedAt: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'When the restored snapshot was taken' })
                        .exactOptional(),
                      triggeredByUser: z.string().nullable(),
                    }),
                    z.object({
                      diskId: Paths1disks1DiskIdParameters0Schema,
                      diskName: z.string(),
                      mountPath: z.string(),
                      usagePercent: z.number(),
                      thresholdPercent: z.number(),
                    }),
                    z.object({
                      diskId: Paths1disks1DiskIdParameters0Schema,
                      diskName: z.string(),
                      mountPath: z.string(),
                      usagePercent: z.number(),
                      thresholdPercent: z.number(),
                    }),
                    z.object({ message: z.string(), imageURL: z.string() }),
                    z.object({ deployId: z.string() }),
                    z.object({ deployId: z.string() }),
                    z.object({ fromInstances: z.int(), toInstances: z.int() }),
                    z.object({
                      jobId: Paths1services1ServiceId1jobs1JobIdParameters1Schema,
                      status: z.lazy(() => Paths1services1ServiceId1jobsGetParameters2SchemaItems),
                      reason: z
                        .lazy(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                        )
                        .exactOptional(),
                    }),
                    z.object({ enabled: z.boolean() }),
                    z.object({ fromURI: z.string(), toURI: z.string() }),
                    z.object({}),
                    z.object({
                      trigger: z.object({
                        user: z
                          .lazy(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                          )
                          .exactOptional(),
                        manual: z
                          .boolean()
                          .meta({ description: 'Maintenance was triggered manually' }),
                        startedByRender: z
                          .boolean()
                          .meta({ description: 'Maintenance was triggered by Render' }),
                      }),
                    }),
                    z.object({
                      buildId: z.string(),
                      trigger: z.lazy(
                        () =>
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
                      ),
                    }),
                    z.object({ from: z.string(), to: z.string() }),
                    z.object({
                      deployCommandExecutionId: z.string(),
                      deployId: z.string(),
                      preDeployStatus: z.lazy(
                        () =>
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
                      ),
                      reason: z.lazy(
                        () =>
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
                      ),
                      status: z.int().meta({ deprecated: true }),
                    }),
                    z.object({ deployCommandExecutionId: z.string(), deployId: z.string() }),
                    z.object({}),
                    z.object({
                      instanceID: z
                        .string()
                        .regex(/^srv-[0-9a-z]{20}-[0-9a-z]{5}$/)
                        .meta({ examples: ['srv-d0cjkelq67qs70c2pugg-sbpkm'] })
                        .exactOptional(),
                      reason: z
                        .lazy(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                        )
                        .exactOptional(),
                    }),
                    z.object({}),
                    z.object({ triggeredByUser: z.string().nullable() }),
                    z.object({}),
                    z.object({}),
                    z.object({
                      actor: z.string(),
                      suspendedByUser: z
                        .lazy(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        )
                        .exactOptional(),
                    }),
                    z.object({
                      actor: z.string(),
                      resumedByUser: z
                        .lazy(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        )
                        .exactOptional(),
                    }),
                    z.object({}),
                    z.object({ trigger: z.string() }),
                    z.object({
                      trigger: z.object({
                        manual: z
                          .boolean()
                          .meta({
                            description:
                              'Edge Cache change was triggered manually from the dashboard',
                          }),
                        user: z
                          .lazy(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                          )
                          .exactOptional(),
                        system: z
                          .boolean()
                          .meta({ description: 'Edge Cache Change was triggered by Render' }),
                      }),
                    }),
                    z.object({
                      trigger: z.lazy(
                        () =>
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
                      ),
                    }),
                    z.object({
                      trigger: z.lazy(
                        () =>
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
                      ),
                    }),
                    z.object({
                      reason: z
                        .string()
                        .meta({
                          description:
                            'Why auto-deploy was disabled (manual_deploy, rollback, or setting_change)',
                        }),
                      fromTrigger: z
                        .unknown()
                        .meta({
                          description:
                            'The auto-deploy trigger value immediately before it was disabled',
                        })
                        .exactOptional(),
                    }),
                    z.object({
                      newTrigger: z
                        .unknown()
                        .meta({
                          description: 'The auto-deploy trigger value after it was re-enabled',
                        })
                        .exactOptional(),
                    }),
                  ]),
                  z.xor([
                    z.object({}),
                    z.object({}),
                    z.object({}),
                    z.object({}),
                    z.object({ leaderId: z.string().exactOptional() }),
                    z.object({
                      user: z
                        .lazy(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        )
                        .exactOptional(),
                      from: z.string(),
                      to: z.string(),
                    }),
                    z.object({
                      user: z
                        .lazy(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        )
                        .exactOptional(),
                      enabled: z.boolean(),
                    }),
                    z.object({
                      user: z
                        .lazy(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        )
                        .exactOptional(),
                    }),
                    z.object({
                      user: z
                        .lazy(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        )
                        .exactOptional(),
                      fromDiskSize: z.int(),
                      toDiskSize: z.int(),
                    }),
                    z.object({ fromStatus: z.string(), toStatus: z.string() }),
                    z.object({ fromReplicas: z.int(), toReplicas: z.int() }),
                    z.object({
                      user: z
                        .lazy(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        )
                        .exactOptional(),
                    }),
                    z.object({}),
                    z.object({ fromVersion: z.string(), toVersion: z.string() }),
                    z.object({
                      user: z
                        .lazy(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        )
                        .exactOptional(),
                      fromVersion: z.string(),
                      toVersion: z.string(),
                    }),
                    z.object({ fromVersion: z.string(), toVersion: z.string() }),
                    z.object({}),
                    z.object({}),
                    z.object({}),
                    z.object({}),
                  ]),
                  z.xor([
                    z.object({}),
                    z.object({ reason: z.string(), message: z.string() }),
                    z.object({}),
                  ]),
                ]),
              }),
            ),
          },
        },
      },
      '400': _400BadRequestResponse,
      '401': _401UnauthorizedResponse,
      '403': _403ForbiddenResponse,
      '404': _404NotFoundResponse,
      '406': _406NotAcceptableResponse,
      '410': _410GoneResponse,
      '429': _429RateLimitResponse,
      '500': _500InternalServerErrorResponse,
      '503': _503ServiceUnavailableResponse,
    },
  }),
  validator(
    'param',
    z.object({
      eventId: z
        .string()
        .regex(/^evt-[0-9a-z]{20}$/)
        .meta({ examples: ['evt-cph1rs3idesc73a2b2mg'] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
