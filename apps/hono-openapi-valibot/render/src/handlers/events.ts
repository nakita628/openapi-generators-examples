import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.object({
                id: Paths1events1EventIdParameters0Schema,
                timestamp: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                serviceId: v.string(),
                type: v.picklist([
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
                details: v.union([
                  v.union([
                    v.object({
                      buildId: v.pipe(
                        v.string(),
                        v.description(
                          'The build published by the build source that could not be fetched.',
                        ),
                      ),
                      message: v.string(),
                    }),
                    v.partial(
                      v.object({
                        fromBuildSourceId: v.pipe(
                          v.string(),
                          v.description(
                            'The previously linked build source. Absent when the service was newly attached.',
                          ),
                        ),
                        toBuildSourceId: v.pipe(
                          v.string(),
                          v.description(
                            'The newly linked build source. Absent when the service was detached.',
                          ),
                        ),
                      }),
                    ),
                    v.object({
                      fromConfig: v.optional(
                        Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
                      ),
                      toConfig:
                        Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
                    }),
                    v.object({
                      fromInstances: v.pipe(v.number(), v.integer()),
                      toInstances: v.pipe(v.number(), v.integer()),
                    }),
                    v.object({
                      fromInstances: v.pipe(v.number(), v.integer()),
                      toInstances: v.pipe(v.number(), v.integer()),
                      currentCPU: v.optional(v.pipe(v.number(), v.integer())),
                      targetCPU: v.optional(v.pipe(v.number(), v.integer())),
                      currentMemory: v.optional(v.pipe(v.number(), v.integer())),
                      targetMemory: v.optional(v.pipe(v.number(), v.integer())),
                    }),
                    v.object({ deletedBranch: v.string(), newBranch: v.string() }),
                    v.object({
                      buildId: v.string(),
                      buildStatus: v.picklist(['succeeded', 'failed', 'canceled']),
                      reason: v.partial(
                        v.object({
                          buildFailed: v.lazy(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
                          ),
                          newBuild: v.object({ id: v.string() }),
                          newDeploy: v.lazy(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
                          ),
                          failure: v.lazy(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                          ),
                        }),
                      ),
                      status: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ deprecated: true }),
                      ),
                    }),
                    v.object({
                      buildId: v.string(),
                      trigger: v.object({
                        firstBuild: v.pipe(
                          v.boolean(),
                          v.description('Deploy was triggered by service creation'),
                        ),
                        envUpdated: v.pipe(
                          v.boolean(),
                          v.description('Deploy was triggered by an environment update'),
                        ),
                        manual: v.pipe(
                          v.boolean(),
                          v.description('Deploy was triggered manually from the dashboard'),
                        ),
                        user: v.optional(
                          v.lazy(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                          ),
                        ),
                        updatedProperty: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('Updated property that triggered the deploy'),
                          ),
                        ),
                        newCommit: v.optional(
                          v.pipe(v.string(), v.description('Commit that triggered the deploy')),
                        ),
                        deployedByRender: v.pipe(
                          v.boolean(),
                          v.description('Deploy was triggered by Render'),
                        ),
                        clearCache: v.pipe(
                          v.boolean(),
                          v.description('Whether the cache was cleared for the deploy'),
                        ),
                        rollback: v.pipe(
                          v.boolean(),
                          v.description('Whether the deploy was triggered by a rollback'),
                        ),
                        rollbackTargetDeployId: v.optional(
                          v.pipe(v.string(), v.description('Deploy ID that was rolled back to')),
                        ),
                      }),
                    }),
                    v.object({
                      id: v.pipe(v.string(), v.description('the commit id')),
                      url: v.pipe(v.string(), v.description('the commit url')),
                    }),
                    v.object({
                      cronJobRunId: v.string(),
                      status: v.picklist(['canceled', 'pending', 'successful', 'unsuccessful']),
                      reason: v.optional(
                        v.object({
                          evicted: v.boolean(),
                          evictionReason: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('Details about why the application was evicted.'),
                            ),
                          ),
                          nonZeroExit: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'If present, the application exited with the specified non-zero status.',
                              ),
                            ),
                          ),
                          earlyExit: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                'If true, the application exited early. Services besides cron jobs should not exit unless receiving a `SIGTERM` signal from Render.',
                              ),
                            ),
                          ),
                          oomKilled: v.optional(v.object({ memoryLimit: v.string() })),
                          timedOutSeconds: v.optional(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                          ),
                          unhealthy: v.optional(v.string()),
                          timedOutReason: v.optional(v.string()),
                        }),
                      ),
                      user: v.optional(
                        v.pipe(
                          v.object({ id: v.string(), email: v.string() }),
                          v.description('User who triggered the action'),
                        ),
                      ),
                    }),
                    v.object({ cronJobRunId: v.string() }),
                    v.object({
                      deployId: v.string(),
                      reason: v.lazy(
                        () =>
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
                      ),
                      deployStatus: v.lazy(
                        () =>
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
                      ),
                      status: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ deprecated: true }),
                      ),
                      buildId: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            "Set when the deploy shipped a build published by the service's linked build source.",
                          ),
                        ),
                      ),
                    }),
                    v.object({
                      deployId: v.string(),
                      trigger: v.lazy(
                        () =>
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
                      ),
                      buildId: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            "Set when the deploy ships a build published by the service's linked build source.",
                          ),
                        ),
                      ),
                    }),
                    v.object({
                      diskId: Paths1disks1DiskIdParameters0Schema,
                      sizeGB: v.pipe(v.number(), v.integer()),
                    }),
                    v.object({
                      diskId: Paths1disks1DiskIdParameters0Schema,
                      fromSizeGB: v.pipe(v.number(), v.integer()),
                      toSizeGB: v.pipe(v.number(), v.integer()),
                    }),
                    v.object({ diskId: Paths1disks1DiskIdParameters0Schema }),
                    v.object({
                      diskId: Paths1disks1DiskIdParameters0Schema,
                      instanceId: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'The instance whose disk was restored, when the restore named one. A service instance ID, or the service ID for an older single disk.',
                          ),
                        ),
                      ),
                      snapshotCreatedAt: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('When the restored snapshot was taken'),
                        ),
                      ),
                      triggeredByUser: v.nullable(v.string()),
                    }),
                    v.object({
                      diskId: Paths1disks1DiskIdParameters0Schema,
                      diskName: v.string(),
                      mountPath: v.string(),
                      usagePercent: v.number(),
                      thresholdPercent: v.number(),
                    }),
                    v.object({
                      diskId: Paths1disks1DiskIdParameters0Schema,
                      diskName: v.string(),
                      mountPath: v.string(),
                      usagePercent: v.number(),
                      thresholdPercent: v.number(),
                    }),
                    v.object({ message: v.string(), imageURL: v.string() }),
                    v.object({ deployId: v.string() }),
                    v.object({ deployId: v.string() }),
                    v.object({
                      fromInstances: v.pipe(v.number(), v.integer()),
                      toInstances: v.pipe(v.number(), v.integer()),
                    }),
                    v.object({
                      jobId: Paths1services1ServiceId1jobs1JobIdParameters1Schema,
                      status: v.lazy(() => Paths1services1ServiceId1jobsGetParameters2SchemaItems),
                      reason: v.optional(
                        v.lazy(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                        ),
                      ),
                    }),
                    v.object({ enabled: v.boolean() }),
                    v.object({ fromURI: v.string(), toURI: v.string() }),
                    v.object({}),
                    v.object({
                      trigger: v.object({
                        user: v.optional(
                          v.lazy(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                          ),
                        ),
                        manual: v.pipe(
                          v.boolean(),
                          v.description('Maintenance was triggered manually'),
                        ),
                        startedByRender: v.pipe(
                          v.boolean(),
                          v.description('Maintenance was triggered by Render'),
                        ),
                      }),
                    }),
                    v.object({
                      buildId: v.string(),
                      trigger: v.lazy(
                        () =>
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
                      ),
                    }),
                    v.object({ from: v.string(), to: v.string() }),
                    v.object({
                      deployCommandExecutionId: v.string(),
                      deployId: v.string(),
                      preDeployStatus: v.lazy(
                        () =>
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
                      ),
                      reason: v.lazy(
                        () =>
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
                      ),
                      status: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ deprecated: true }),
                      ),
                    }),
                    v.object({ deployCommandExecutionId: v.string(), deployId: v.string() }),
                    v.object({}),
                    v.partial(
                      v.object({
                        instanceID: v.pipe(
                          v.pipe(v.string(), v.regex(/^srv-[0-9a-z]{20}-[0-9a-z]{5}$/)),
                          v.metadata({ examples: ['srv-d0cjkelq67qs70c2pugg-sbpkm'] }),
                        ),
                        reason: v.lazy(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                        ),
                      }),
                    ),
                    v.object({}),
                    v.object({ triggeredByUser: v.nullable(v.string()) }),
                    v.object({}),
                    v.object({}),
                    v.object({
                      actor: v.string(),
                      suspendedByUser: v.optional(
                        v.lazy(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        ),
                      ),
                    }),
                    v.object({
                      actor: v.string(),
                      resumedByUser: v.optional(
                        v.lazy(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        ),
                      ),
                    }),
                    v.object({}),
                    v.object({ trigger: v.string() }),
                    v.object({
                      trigger: v.object({
                        manual: v.pipe(
                          v.boolean(),
                          v.description(
                            'Edge Cache change was triggered manually from the dashboard',
                          ),
                        ),
                        user: v.optional(
                          v.lazy(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                          ),
                        ),
                        system: v.pipe(
                          v.boolean(),
                          v.description('Edge Cache Change was triggered by Render'),
                        ),
                      }),
                    }),
                    v.object({
                      trigger: v.lazy(
                        () =>
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
                      ),
                    }),
                    v.object({
                      trigger: v.lazy(
                        () =>
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
                      ),
                    }),
                    v.object({
                      reason: v.pipe(
                        v.string(),
                        v.description(
                          'Why auto-deploy was disabled (manual_deploy, rollback, or setting_change)',
                        ),
                      ),
                      fromTrigger: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.description(
                            'The auto-deploy trigger value immediately before it was disabled',
                          ),
                        ),
                      ),
                    }),
                    v.partial(
                      v.object({
                        newTrigger: v.pipe(
                          v.unknown(),
                          v.description('The auto-deploy trigger value after it was re-enabled'),
                        ),
                      }),
                    ),
                  ]),
                  v.union([
                    v.object({}),
                    v.object({}),
                    v.object({}),
                    v.object({}),
                    v.partial(v.object({ leaderId: v.string() })),
                    v.object({
                      user: v.optional(
                        v.lazy(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        ),
                      ),
                      from: v.string(),
                      to: v.string(),
                    }),
                    v.object({
                      user: v.optional(
                        v.lazy(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        ),
                      ),
                      enabled: v.boolean(),
                    }),
                    v.partial(
                      v.object({
                        user: v.lazy(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        ),
                      }),
                    ),
                    v.object({
                      user: v.optional(
                        v.lazy(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        ),
                      ),
                      fromDiskSize: v.pipe(v.number(), v.integer()),
                      toDiskSize: v.pipe(v.number(), v.integer()),
                    }),
                    v.object({ fromStatus: v.string(), toStatus: v.string() }),
                    v.object({
                      fromReplicas: v.pipe(v.number(), v.integer()),
                      toReplicas: v.pipe(v.number(), v.integer()),
                    }),
                    v.partial(
                      v.object({
                        user: v.lazy(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        ),
                      }),
                    ),
                    v.object({}),
                    v.object({ fromVersion: v.string(), toVersion: v.string() }),
                    v.object({
                      user: v.optional(
                        v.lazy(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        ),
                      ),
                      fromVersion: v.string(),
                      toVersion: v.string(),
                    }),
                    v.object({ fromVersion: v.string(), toVersion: v.string() }),
                    v.object({}),
                    v.object({}),
                    v.object({}),
                    v.object({}),
                  ]),
                  v.union([
                    v.object({}),
                    v.object({ reason: v.string(), message: v.string() }),
                    v.object({}),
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
    v.object({
      eventId: v.pipe(
        v.pipe(v.string(), v.regex(/^evt-[0-9a-z]{20}$/)),
        v.metadata({ examples: ['evt-cph1rs3idesc73a2b2mg'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
