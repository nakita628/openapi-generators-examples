import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  id: Paths1events1EventIdParameters0Schema,
                  timestamp: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  serviceId: Schema.String,
                  type: Schema.Literals([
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
                  details: Schema.Union([
                    Schema.Union([
                      Schema.Struct({
                        buildId: Schema.String.annotate({
                          description:
                            'The build published by the build source that could not be fetched.',
                        }),
                        message: Schema.String,
                      }),
                      Schema.Struct({
                        fromBuildSourceId: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The previously linked build source. Absent when the service was newly attached.',
                          }),
                        ),
                        toBuildSourceId: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The newly linked build source. Absent when the service was detached.',
                          }),
                        ),
                      }),
                      Schema.Struct({
                        fromConfig: Schema.optionalKey(
                          Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
                        ),
                        toConfig:
                          Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
                      }),
                      Schema.Struct({
                        fromInstances: Schema.Number.check(Schema.isInt()),
                        toInstances: Schema.Number.check(Schema.isInt()),
                      }),
                      Schema.Struct({
                        fromInstances: Schema.Number.check(Schema.isInt()),
                        toInstances: Schema.Number.check(Schema.isInt()),
                        currentCPU: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        targetCPU: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        currentMemory: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        targetMemory: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                      Schema.Struct({ deletedBranch: Schema.String, newBranch: Schema.String }),
                      Schema.Struct({
                        buildId: Schema.String,
                        buildStatus: Schema.Literals(['succeeded', 'failed', 'canceled']),
                        reason: Schema.Struct({
                          buildFailed: Schema.optionalKey(
                            Schema.suspend(
                              () =>
                                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
                            ),
                          ),
                          newBuild: Schema.optionalKey(Schema.Struct({ id: Schema.String })),
                          newDeploy: Schema.optionalKey(
                            Schema.suspend(
                              () =>
                                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
                            ),
                          ),
                          failure: Schema.optionalKey(
                            Schema.suspend(
                              () =>
                                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                            ),
                          ),
                        }),
                        status: Schema.Number.check(Schema.isInt()).annotate({
                          jsonSchemaDeprecated: true,
                        }),
                      }),
                      Schema.Struct({
                        buildId: Schema.String,
                        trigger: Schema.Struct({
                          firstBuild: Schema.Boolean.annotate({
                            description: 'Deploy was triggered by service creation',
                          }),
                          envUpdated: Schema.Boolean.annotate({
                            description: 'Deploy was triggered by an environment update',
                          }),
                          manual: Schema.Boolean.annotate({
                            description: 'Deploy was triggered manually from the dashboard',
                          }),
                          user: Schema.optionalKey(
                            Schema.suspend(
                              () =>
                                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                            ),
                          ),
                          updatedProperty: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Updated property that triggered the deploy',
                            }),
                          ),
                          newCommit: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Commit that triggered the deploy',
                            }),
                          ),
                          deployedByRender: Schema.Boolean.annotate({
                            description: 'Deploy was triggered by Render',
                          }),
                          clearCache: Schema.Boolean.annotate({
                            description: 'Whether the cache was cleared for the deploy',
                          }),
                          rollback: Schema.Boolean.annotate({
                            description: 'Whether the deploy was triggered by a rollback',
                          }),
                          rollbackTargetDeployId: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Deploy ID that was rolled back to',
                            }),
                          ),
                        }),
                      }),
                      Schema.Struct({
                        id: Schema.String.annotate({ description: 'the commit id' }),
                        url: Schema.String.annotate({ description: 'the commit url' }),
                      }),
                      Schema.Struct({
                        cronJobRunId: Schema.String,
                        status: Schema.Literals([
                          'canceled',
                          'pending',
                          'successful',
                          'unsuccessful',
                        ]),
                        reason: Schema.optionalKey(
                          Schema.Struct({
                            evicted: Schema.Boolean,
                            evictionReason: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Details about why the application was evicted.',
                              }),
                            ),
                            nonZeroExit: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'If present, the application exited with the specified non-zero status.',
                              }),
                            ),
                            earlyExit: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'If true, the application exited early. Services besides cron jobs should not exit unless receiving a `SIGTERM` signal from Render.',
                              }),
                            ),
                            oomKilled: Schema.optionalKey(
                              Schema.Struct({ memoryLimit: Schema.String }),
                            ),
                            timedOutSeconds: Schema.optionalKey(
                              Schema.Union([
                                Schema.BigInt,
                                Schema.Number.check(Schema.isInt()),
                                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                              ])
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.BigInt,
                                    SchemaTransformation.transform({
                                      decode: (input) => BigInt(input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                            ),
                            unhealthy: Schema.optionalKey(Schema.String),
                            timedOutReason: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        user: Schema.optionalKey(
                          Schema.Struct({ id: Schema.String, email: Schema.String }).annotate({
                            description: 'User who triggered the action',
                          }),
                        ),
                      }),
                      Schema.Struct({ cronJobRunId: Schema.String }),
                      Schema.Struct({
                        deployId: Schema.String,
                        reason: Schema.suspend(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
                        ),
                        deployStatus: Schema.suspend(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
                        ),
                        status: Schema.Number.check(Schema.isInt()).annotate({
                          jsonSchemaDeprecated: true,
                        }),
                        buildId: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Set when the deploy shipped a build published by the service's linked build source.",
                          }),
                        ),
                      }),
                      Schema.Struct({
                        deployId: Schema.String,
                        trigger: Schema.suspend(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
                        ),
                        buildId: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Set when the deploy ships a build published by the service's linked build source.",
                          }),
                        ),
                      }),
                      Schema.Struct({
                        diskId: Paths1disks1DiskIdParameters0Schema,
                        sizeGB: Schema.Number.check(Schema.isInt()),
                      }),
                      Schema.Struct({
                        diskId: Paths1disks1DiskIdParameters0Schema,
                        fromSizeGB: Schema.Number.check(Schema.isInt()),
                        toSizeGB: Schema.Number.check(Schema.isInt()),
                      }),
                      Schema.Struct({ diskId: Paths1disks1DiskIdParameters0Schema }),
                      Schema.Struct({
                        diskId: Paths1disks1DiskIdParameters0Schema,
                        instanceId: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The instance whose disk was restored, when the restore named one. A service instance ID, or the service ID for an older single disk.',
                          }),
                        ),
                        snapshotCreatedAt: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({ description: 'When the restored snapshot was taken' }),
                        ),
                        triggeredByUser: Schema.NullOr(Schema.String),
                      }),
                      Schema.Struct({
                        diskId: Paths1disks1DiskIdParameters0Schema,
                        diskName: Schema.String,
                        mountPath: Schema.String,
                        usagePercent: Schema.Number,
                        thresholdPercent: Schema.Number,
                      }),
                      Schema.Struct({
                        diskId: Paths1disks1DiskIdParameters0Schema,
                        diskName: Schema.String,
                        mountPath: Schema.String,
                        usagePercent: Schema.Number,
                        thresholdPercent: Schema.Number,
                      }),
                      Schema.Struct({ message: Schema.String, imageURL: Schema.String }),
                      Schema.Struct({ deployId: Schema.String }),
                      Schema.Struct({ deployId: Schema.String }),
                      Schema.Struct({
                        fromInstances: Schema.Number.check(Schema.isInt()),
                        toInstances: Schema.Number.check(Schema.isInt()),
                      }),
                      Schema.Struct({
                        jobId: Paths1services1ServiceId1jobs1JobIdParameters1Schema,
                        status: Schema.suspend(
                          () => Paths1services1ServiceId1jobsGetParameters2SchemaItems,
                        ),
                        reason: Schema.optionalKey(
                          Schema.suspend(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                          ),
                        ),
                      }),
                      Schema.Struct({ enabled: Schema.Boolean }),
                      Schema.Struct({ fromURI: Schema.String, toURI: Schema.String }),
                      Schema.Struct({}),
                      Schema.Struct({
                        trigger: Schema.Struct({
                          user: Schema.optionalKey(
                            Schema.suspend(
                              () =>
                                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                            ),
                          ),
                          manual: Schema.Boolean.annotate({
                            description: 'Maintenance was triggered manually',
                          }),
                          startedByRender: Schema.Boolean.annotate({
                            description: 'Maintenance was triggered by Render',
                          }),
                        }),
                      }),
                      Schema.Struct({
                        buildId: Schema.String,
                        trigger: Schema.suspend(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
                        ),
                      }),
                      Schema.Struct({ from: Schema.String, to: Schema.String }),
                      Schema.Struct({
                        deployCommandExecutionId: Schema.String,
                        deployId: Schema.String,
                        preDeployStatus: Schema.suspend(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
                        ),
                        reason: Schema.suspend(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
                        ),
                        status: Schema.Number.check(Schema.isInt()).annotate({
                          jsonSchemaDeprecated: true,
                        }),
                      }),
                      Schema.Struct({
                        deployCommandExecutionId: Schema.String,
                        deployId: Schema.String,
                      }),
                      Schema.Struct({}),
                      Schema.Struct({
                        instanceID: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^srv-[0-9a-z]{20}-[0-9a-z]{5}$/),
                          ).annotate({ jsonSchemaExamples: ['srv-d0cjkelq67qs70c2pugg-sbpkm'] }),
                        ),
                        reason: Schema.optionalKey(
                          Schema.suspend(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                          ),
                        ),
                      }),
                      Schema.Struct({}),
                      Schema.Struct({ triggeredByUser: Schema.NullOr(Schema.String) }),
                      Schema.Struct({}),
                      Schema.Struct({}),
                      Schema.Struct({
                        actor: Schema.String,
                        suspendedByUser: Schema.optionalKey(
                          Schema.suspend(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                          ),
                        ),
                      }),
                      Schema.Struct({
                        actor: Schema.String,
                        resumedByUser: Schema.optionalKey(
                          Schema.suspend(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                          ),
                        ),
                      }),
                      Schema.Struct({}),
                      Schema.Struct({ trigger: Schema.String }),
                      Schema.Struct({
                        trigger: Schema.Struct({
                          manual: Schema.Boolean.annotate({
                            description:
                              'Edge Cache change was triggered manually from the dashboard',
                          }),
                          user: Schema.optionalKey(
                            Schema.suspend(
                              () =>
                                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                            ),
                          ),
                          system: Schema.Boolean.annotate({
                            description: 'Edge Cache Change was triggered by Render',
                          }),
                        }),
                      }),
                      Schema.Struct({
                        trigger: Schema.suspend(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
                        ),
                      }),
                      Schema.Struct({
                        trigger: Schema.suspend(
                          () =>
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
                        ),
                      }),
                      Schema.Struct({
                        reason: Schema.String.annotate({
                          description:
                            'Why auto-deploy was disabled (manual_deploy, rollback, or setting_change)',
                        }),
                        fromTrigger: Schema.optionalKey(
                          Schema.Unknown.annotate({
                            description:
                              'The auto-deploy trigger value immediately before it was disabled',
                          }),
                        ),
                      }),
                      Schema.Struct({
                        newTrigger: Schema.optionalKey(
                          Schema.Unknown.annotate({
                            description: 'The auto-deploy trigger value after it was re-enabled',
                          }),
                        ),
                      }),
                    ]),
                    Schema.Union([
                      Schema.Struct({}),
                      Schema.Struct({}),
                      Schema.Struct({}),
                      Schema.Struct({}),
                      Schema.Struct({ leaderId: Schema.optionalKey(Schema.String) }),
                      Schema.Struct({
                        user: Schema.optionalKey(
                          Schema.suspend(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                          ),
                        ),
                        from: Schema.String,
                        to: Schema.String,
                      }),
                      Schema.Struct({
                        user: Schema.optionalKey(
                          Schema.suspend(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                          ),
                        ),
                        enabled: Schema.Boolean,
                      }),
                      Schema.Struct({
                        user: Schema.optionalKey(
                          Schema.suspend(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                          ),
                        ),
                      }),
                      Schema.Struct({
                        user: Schema.optionalKey(
                          Schema.suspend(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                          ),
                        ),
                        fromDiskSize: Schema.Number.check(Schema.isInt()),
                        toDiskSize: Schema.Number.check(Schema.isInt()),
                      }),
                      Schema.Struct({ fromStatus: Schema.String, toStatus: Schema.String }),
                      Schema.Struct({
                        fromReplicas: Schema.Number.check(Schema.isInt()),
                        toReplicas: Schema.Number.check(Schema.isInt()),
                      }),
                      Schema.Struct({
                        user: Schema.optionalKey(
                          Schema.suspend(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                          ),
                        ),
                      }),
                      Schema.Struct({}),
                      Schema.Struct({ fromVersion: Schema.String, toVersion: Schema.String }),
                      Schema.Struct({
                        user: Schema.optionalKey(
                          Schema.suspend(
                            () =>
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                          ),
                        ),
                        fromVersion: Schema.String,
                        toVersion: Schema.String,
                      }),
                      Schema.Struct({ fromVersion: Schema.String, toVersion: Schema.String }),
                      Schema.Struct({}),
                      Schema.Struct({}),
                      Schema.Struct({}),
                      Schema.Struct({}),
                    ]),
                    Schema.Union([
                      Schema.Struct({}),
                      Schema.Struct({ reason: Schema.String, message: Schema.String }),
                      Schema.Struct({}),
                    ]),
                  ]),
                }),
              ),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        eventId: Schema.String.check(Schema.isPattern(/^evt-[0-9a-z]{20}$/)).annotate({
          jsonSchemaExamples: ['evt-cph1rs3idesc73a2b2mg'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
