import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                id: Paths1events1EventIdParameters0Schema,
                timestamp: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                serviceId: 'string',
                type: type.enumerated(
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
                ),
                details: type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type(
                                                                      type(
                                                                        type(
                                                                          type(
                                                                            type(
                                                                              type(
                                                                                type(
                                                                                  type(
                                                                                    type(
                                                                                      type(
                                                                                        type(
                                                                                          type(
                                                                                            type(
                                                                                              type(
                                                                                                type(
                                                                                                  type(
                                                                                                    type(
                                                                                                      type(
                                                                                                        type(
                                                                                                          type(
                                                                                                            type(
                                                                                                              type(
                                                                                                                type(
                                                                                                                  {
                                                                                                                    buildId:
                                                                                                                      type(
                                                                                                                        'string',
                                                                                                                      ).describe(
                                                                                                                        'The build published by the build source that could not be fetched.',
                                                                                                                      ),
                                                                                                                    message:
                                                                                                                      'string',
                                                                                                                  },
                                                                                                                ),
                                                                                                              ).or(
                                                                                                                type(
                                                                                                                  {
                                                                                                                    'fromBuildSourceId?':
                                                                                                                      type(
                                                                                                                        'string',
                                                                                                                      ).describe(
                                                                                                                        'The previously linked build source. Absent when the service was newly attached.',
                                                                                                                      ),
                                                                                                                    'toBuildSourceId?':
                                                                                                                      type(
                                                                                                                        'string',
                                                                                                                      ).describe(
                                                                                                                        'The newly linked build source. Absent when the service was detached.',
                                                                                                                      ),
                                                                                                                  },
                                                                                                                ),
                                                                                                              ),
                                                                                                            ).or(
                                                                                                              type(
                                                                                                                {
                                                                                                                  'fromConfig?':
                                                                                                                    Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
                                                                                                                  toConfig:
                                                                                                                    Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
                                                                                                                },
                                                                                                              ),
                                                                                                            ),
                                                                                                          ).or(
                                                                                                            type(
                                                                                                              {
                                                                                                                fromInstances:
                                                                                                                  'number.integer',
                                                                                                                toInstances:
                                                                                                                  'number.integer',
                                                                                                              },
                                                                                                            ),
                                                                                                          ),
                                                                                                        ).or(
                                                                                                          type(
                                                                                                            {
                                                                                                              fromInstances:
                                                                                                                'number.integer',
                                                                                                              toInstances:
                                                                                                                'number.integer',
                                                                                                              'currentCPU?':
                                                                                                                'number.integer',
                                                                                                              'targetCPU?':
                                                                                                                'number.integer',
                                                                                                              'currentMemory?':
                                                                                                                'number.integer',
                                                                                                              'targetMemory?':
                                                                                                                'number.integer',
                                                                                                            },
                                                                                                          ),
                                                                                                        ),
                                                                                                      ).or(
                                                                                                        type(
                                                                                                          {
                                                                                                            deletedBranch:
                                                                                                              'string',
                                                                                                            newBranch:
                                                                                                              'string',
                                                                                                          },
                                                                                                        ),
                                                                                                      ),
                                                                                                    ).or(
                                                                                                      type(
                                                                                                        {
                                                                                                          buildId:
                                                                                                            'string',
                                                                                                          buildStatus:
                                                                                                            "'succeeded' | 'failed' | 'canceled'",
                                                                                                          reason:
                                                                                                            type(
                                                                                                              {
                                                                                                                'buildFailed?':
                                                                                                                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
                                                                                                                'newBuild?':
                                                                                                                  type(
                                                                                                                    {
                                                                                                                      id: 'string',
                                                                                                                    },
                                                                                                                  ),
                                                                                                                'newDeploy?':
                                                                                                                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
                                                                                                                'failure?':
                                                                                                                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                                                                                                              },
                                                                                                            ),
                                                                                                          status:
                                                                                                            'number.integer',
                                                                                                        },
                                                                                                      ),
                                                                                                    ),
                                                                                                  ).or(
                                                                                                    type(
                                                                                                      {
                                                                                                        buildId:
                                                                                                          'string',
                                                                                                        trigger:
                                                                                                          type(
                                                                                                            {
                                                                                                              firstBuild:
                                                                                                                type(
                                                                                                                  'boolean',
                                                                                                                ).describe(
                                                                                                                  'Deploy was triggered by service creation',
                                                                                                                ),
                                                                                                              envUpdated:
                                                                                                                type(
                                                                                                                  'boolean',
                                                                                                                ).describe(
                                                                                                                  'Deploy was triggered by an environment update',
                                                                                                                ),
                                                                                                              manual:
                                                                                                                type(
                                                                                                                  'boolean',
                                                                                                                ).describe(
                                                                                                                  'Deploy was triggered manually from the dashboard',
                                                                                                                ),
                                                                                                              'user?':
                                                                                                                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                                                                                              'updatedProperty?':
                                                                                                                type(
                                                                                                                  'string',
                                                                                                                ).describe(
                                                                                                                  'Updated property that triggered the deploy',
                                                                                                                ),
                                                                                                              'newCommit?':
                                                                                                                type(
                                                                                                                  'string',
                                                                                                                ).describe(
                                                                                                                  'Commit that triggered the deploy',
                                                                                                                ),
                                                                                                              deployedByRender:
                                                                                                                type(
                                                                                                                  'boolean',
                                                                                                                ).describe(
                                                                                                                  'Deploy was triggered by Render',
                                                                                                                ),
                                                                                                              clearCache:
                                                                                                                type(
                                                                                                                  'boolean',
                                                                                                                ).describe(
                                                                                                                  'Whether the cache was cleared for the deploy',
                                                                                                                ),
                                                                                                              rollback:
                                                                                                                type(
                                                                                                                  'boolean',
                                                                                                                ).describe(
                                                                                                                  'Whether the deploy was triggered by a rollback',
                                                                                                                ),
                                                                                                              'rollbackTargetDeployId?':
                                                                                                                type(
                                                                                                                  'string',
                                                                                                                ).describe(
                                                                                                                  'Deploy ID that was rolled back to',
                                                                                                                ),
                                                                                                            },
                                                                                                          ),
                                                                                                      },
                                                                                                    ),
                                                                                                  ),
                                                                                                ).or(
                                                                                                  type(
                                                                                                    {
                                                                                                      id: type(
                                                                                                        'string',
                                                                                                      ).describe(
                                                                                                        'the commit id',
                                                                                                      ),
                                                                                                      url: type(
                                                                                                        'string',
                                                                                                      ).describe(
                                                                                                        'the commit url',
                                                                                                      ),
                                                                                                    },
                                                                                                  ),
                                                                                                ),
                                                                                              ).or(
                                                                                                type(
                                                                                                  {
                                                                                                    cronJobRunId:
                                                                                                      'string',
                                                                                                    status:
                                                                                                      "'canceled' | 'pending' | 'successful' | 'unsuccessful'",
                                                                                                    'reason?':
                                                                                                      type(
                                                                                                        {
                                                                                                          evicted:
                                                                                                            'boolean',
                                                                                                          'evictionReason?':
                                                                                                            type(
                                                                                                              'string',
                                                                                                            ).describe(
                                                                                                              'Details about why the application was evicted.',
                                                                                                            ),
                                                                                                          'nonZeroExit?':
                                                                                                            type(
                                                                                                              'number.integer',
                                                                                                            ).describe(
                                                                                                              'If present, the application exited with the specified non-zero status.',
                                                                                                            ),
                                                                                                          'earlyExit?':
                                                                                                            type(
                                                                                                              'boolean',
                                                                                                            ).describe(
                                                                                                              'If true, the application exited early. Services besides cron jobs should not exit unless receiving a `SIGTERM` signal from Render.',
                                                                                                            ),
                                                                                                          'oomKilled?':
                                                                                                            type(
                                                                                                              {
                                                                                                                memoryLimit:
                                                                                                                  'string',
                                                                                                              },
                                                                                                            ),
                                                                                                          'timedOutSeconds?':
                                                                                                            type(
                                                                                                              'bigint | number.integer',
                                                                                                            )
                                                                                                              .or(
                                                                                                                /^-?\d+$/,
                                                                                                              )
                                                                                                              .pipe(
                                                                                                                (
                                                                                                                  data,
                                                                                                                ) =>
                                                                                                                  BigInt(
                                                                                                                    data,
                                                                                                                  ),
                                                                                                              )
                                                                                                              .narrow(
                                                                                                                (
                                                                                                                  data,
                                                                                                                  ctx,
                                                                                                                ) =>
                                                                                                                  (data >=
                                                                                                                    -9223372036854775808n &&
                                                                                                                    data <=
                                                                                                                      9223372036854775807n) ||
                                                                                                                  ctx.mustBe(
                                                                                                                    'an int64',
                                                                                                                  ),
                                                                                                              ),
                                                                                                          'unhealthy?':
                                                                                                            'string',
                                                                                                          'timedOutReason?':
                                                                                                            'string',
                                                                                                        },
                                                                                                      ),
                                                                                                    'user?':
                                                                                                      type(
                                                                                                        {
                                                                                                          id: 'string',
                                                                                                          email:
                                                                                                            'string',
                                                                                                        },
                                                                                                      ).describe(
                                                                                                        'User who triggered the action',
                                                                                                      ),
                                                                                                  },
                                                                                                ),
                                                                                              ),
                                                                                            ).or(
                                                                                              type({
                                                                                                cronJobRunId:
                                                                                                  'string',
                                                                                              }),
                                                                                            ),
                                                                                          ).or(
                                                                                            type({
                                                                                              deployId:
                                                                                                'string',
                                                                                              reason:
                                                                                                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
                                                                                              deployStatus:
                                                                                                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
                                                                                              status:
                                                                                                'number.integer',
                                                                                              'buildId?':
                                                                                                type(
                                                                                                  'string',
                                                                                                ).describe(
                                                                                                  "Set when the deploy shipped a build published by the service's linked build source.",
                                                                                                ),
                                                                                            }),
                                                                                          ),
                                                                                        ).or(
                                                                                          type({
                                                                                            deployId:
                                                                                              'string',
                                                                                            trigger:
                                                                                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
                                                                                            'buildId?':
                                                                                              type(
                                                                                                'string',
                                                                                              ).describe(
                                                                                                "Set when the deploy ships a build published by the service's linked build source.",
                                                                                              ),
                                                                                          }),
                                                                                        ),
                                                                                      ).or(
                                                                                        type({
                                                                                          diskId:
                                                                                            Paths1disks1DiskIdParameters0Schema,
                                                                                          sizeGB:
                                                                                            'number.integer',
                                                                                        }),
                                                                                      ),
                                                                                    ).or(
                                                                                      type({
                                                                                        diskId:
                                                                                          Paths1disks1DiskIdParameters0Schema,
                                                                                        fromSizeGB:
                                                                                          'number.integer',
                                                                                        toSizeGB:
                                                                                          'number.integer',
                                                                                      }),
                                                                                    ),
                                                                                  ).or(
                                                                                    type({
                                                                                      diskId:
                                                                                        Paths1disks1DiskIdParameters0Schema,
                                                                                    }),
                                                                                  ),
                                                                                ).or(
                                                                                  type({
                                                                                    diskId:
                                                                                      Paths1disks1DiskIdParameters0Schema,
                                                                                    'instanceId?':
                                                                                      type(
                                                                                        'string',
                                                                                      ).describe(
                                                                                        'The instance whose disk was restored, when the restore named one. A service instance ID, or the service ID for an older single disk.',
                                                                                      ),
                                                                                    'snapshotCreatedAt?':
                                                                                      type(
                                                                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                                                                      ).describe(
                                                                                        'When the restored snapshot was taken',
                                                                                      ),
                                                                                    triggeredByUser:
                                                                                      'string | null',
                                                                                  }),
                                                                                ),
                                                                              ).or(
                                                                                type({
                                                                                  diskId:
                                                                                    Paths1disks1DiskIdParameters0Schema,
                                                                                  diskName:
                                                                                    'string',
                                                                                  mountPath:
                                                                                    'string',
                                                                                  usagePercent:
                                                                                    'number',
                                                                                  thresholdPercent:
                                                                                    'number',
                                                                                }),
                                                                              ),
                                                                            ).or(
                                                                              type({
                                                                                diskId:
                                                                                  Paths1disks1DiskIdParameters0Schema,
                                                                                diskName: 'string',
                                                                                mountPath: 'string',
                                                                                usagePercent:
                                                                                  'number',
                                                                                thresholdPercent:
                                                                                  'number',
                                                                              }),
                                                                            ),
                                                                          ).or(
                                                                            type({
                                                                              message: 'string',
                                                                              imageURL: 'string',
                                                                            }),
                                                                          ),
                                                                        ).or(
                                                                          type({
                                                                            deployId: 'string',
                                                                          }),
                                                                        ),
                                                                      ).or(
                                                                        type({
                                                                          deployId: 'string',
                                                                        }),
                                                                      ),
                                                                    ).or(
                                                                      type({
                                                                        fromInstances:
                                                                          'number.integer',
                                                                        toInstances:
                                                                          'number.integer',
                                                                      }),
                                                                    ),
                                                                  ).or(
                                                                    type({
                                                                      jobId:
                                                                        Paths1services1ServiceId1jobs1JobIdParameters1Schema,
                                                                      status:
                                                                        Paths1services1ServiceId1jobsGetParameters2SchemaItems,
                                                                      'reason?':
                                                                        Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                                                                    }),
                                                                  ),
                                                                ).or(type({ enabled: 'boolean' })),
                                                              ).or(
                                                                type({
                                                                  fromURI: 'string',
                                                                  toURI: 'string',
                                                                }),
                                                              ),
                                                            ).or(type({})),
                                                          ).or(
                                                            type({
                                                              trigger: type({
                                                                'user?':
                                                                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                                                manual: type('boolean').describe(
                                                                  'Maintenance was triggered manually',
                                                                ),
                                                                startedByRender: type(
                                                                  'boolean',
                                                                ).describe(
                                                                  'Maintenance was triggered by Render',
                                                                ),
                                                              }),
                                                            }),
                                                          ),
                                                        ).or(
                                                          type({
                                                            buildId: 'string',
                                                            trigger:
                                                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
                                                          }),
                                                        ),
                                                      ).or(type({ from: 'string', to: 'string' })),
                                                    ).or(
                                                      type({
                                                        deployCommandExecutionId: 'string',
                                                        deployId: 'string',
                                                        preDeployStatus:
                                                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
                                                        reason:
                                                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
                                                        status: 'number.integer',
                                                      }),
                                                    ),
                                                  ).or(
                                                    type({
                                                      deployCommandExecutionId: 'string',
                                                      deployId: 'string',
                                                    }),
                                                  ),
                                                ).or(type({})),
                                              ).or(
                                                type({
                                                  'instanceID?': type('string').and(
                                                    /^srv-[0-9a-z]{20}-[0-9a-z]{5}$/,
                                                  ),
                                                  'reason?':
                                                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                                                }),
                                              ),
                                            ).or(type({})),
                                          ).or(type({ triggeredByUser: 'string | null' })),
                                        ).or(type({})),
                                      ).or(type({})),
                                    ).or(
                                      type({
                                        actor: 'string',
                                        'suspendedByUser?':
                                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      actor: 'string',
                                      'resumedByUser?':
                                        Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                    }),
                                  ),
                                ).or(type({})),
                              ).or(type({ trigger: 'string' })),
                            ).or(
                              type({
                                trigger: type({
                                  manual: type('boolean').describe(
                                    'Edge Cache change was triggered manually from the dashboard',
                                  ),
                                  'user?':
                                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                  system: type('boolean').describe(
                                    'Edge Cache Change was triggered by Render',
                                  ),
                                }),
                              }),
                            ),
                          ).or(
                            type({
                              trigger:
                                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
                            }),
                          ),
                        ).or(
                          type({
                            trigger:
                              Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
                          }),
                        ),
                      ).or(
                        type({
                          reason: type('string').describe(
                            'Why auto-deploy was disabled (manual_deploy, rollback, or setting_change)',
                          ),
                          'fromTrigger?': type('unknown').describe(
                            'The auto-deploy trigger value immediately before it was disabled',
                          ),
                        }),
                      ),
                    ).or(
                      type({
                        'newTrigger?': type('unknown').describe(
                          'The auto-deploy trigger value after it was re-enabled',
                        ),
                      }),
                    ),
                  ).or(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(type(type({})).or(type({}))).or(
                                                        type({}),
                                                      ),
                                                    ).or(type({})),
                                                  ).or(type({ 'leaderId?': 'string' })),
                                                ).or(
                                                  type({
                                                    'user?':
                                                      Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                                    from: 'string',
                                                    to: 'string',
                                                  }),
                                                ),
                                              ).or(
                                                type({
                                                  'user?':
                                                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                                  enabled: 'boolean',
                                                }),
                                              ),
                                            ).or(
                                              type({
                                                'user?':
                                                  Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                              }),
                                            ),
                                          ).or(
                                            type({
                                              'user?':
                                                Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                              fromDiskSize: 'number.integer',
                                              toDiskSize: 'number.integer',
                                            }),
                                          ),
                                        ).or(type({ fromStatus: 'string', toStatus: 'string' })),
                                      ).or(
                                        type({
                                          fromReplicas: 'number.integer',
                                          toReplicas: 'number.integer',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        'user?':
                                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                      }),
                                    ),
                                  ).or(type({})),
                                ).or(type({ fromVersion: 'string', toVersion: 'string' })),
                              ).or(
                                type({
                                  'user?':
                                    Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                                  fromVersion: 'string',
                                  toVersion: 'string',
                                }),
                              ),
                            ).or(type({ fromVersion: 'string', toVersion: 'string' })),
                          ).or(type({})),
                        ).or(type({})),
                      ).or(type({})),
                    ).or(type({})),
                  ),
                ).or(
                  type(type(type({})).or(type({ reason: 'string', message: 'string' }))).or(
                    type({}),
                  ),
                ),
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
  validator('param', type({ eventId: type('string').and(/^evt-[0-9a-z]{20}$/) })),
  (c) => { throw new Error('Not implemented') },
)
