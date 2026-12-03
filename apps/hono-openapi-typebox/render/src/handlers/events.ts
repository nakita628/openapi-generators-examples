import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  id: Paths1events1EventIdParameters0Schema,
                  timestamp: Type.String({ format: 'date-time' }),
                  serviceId: Type.String(),
                  type: Type.Union([
                    Type.Literal('artifact_fetch_failed'),
                    Type.Literal('artifact_source_changed'),
                    Type.Literal('autoscaling_config_changed'),
                    Type.Literal('autoscaling_ended'),
                    Type.Literal('autoscaling_started'),
                    Type.Literal('branch_deleted'),
                    Type.Literal('build_ended'),
                    Type.Literal('build_started'),
                    Type.Literal('commit_ignored'),
                    Type.Literal('cron_job_run_ended'),
                    Type.Literal('cron_job_run_started'),
                    Type.Literal('deploy_ended'),
                    Type.Literal('deploy_started'),
                    Type.Literal('disk_created'),
                    Type.Literal('disk_updated'),
                    Type.Literal('disk_deleted'),
                    Type.Literal('disk_snapshot_restored'),
                    Type.Literal('image_pull_failed'),
                    Type.Literal('instance_count_changed'),
                    Type.Literal('job_run_ended'),
                    Type.Literal('maintenance_mode_enabled'),
                    Type.Literal('maintenance_mode_uri_updated'),
                    Type.Literal('maintenance_ended'),
                    Type.Literal('maintenance_started'),
                    Type.Literal('pipeline_minutes_exhausted'),
                    Type.Literal('plan_changed'),
                    Type.Literal('pre_deploy_ended'),
                    Type.Literal('pre_deploy_started'),
                    Type.Literal('server_available'),
                    Type.Literal('server_failed'),
                    Type.Literal('server_hardware_failure'),
                    Type.Literal('server_restarted'),
                    Type.Literal('service_resumed'),
                    Type.Literal('service_suspended'),
                    Type.Literal('zero_downtime_redeploy_ended'),
                    Type.Literal('zero_downtime_redeploy_started'),
                    Type.Literal('edge_cache_enabled'),
                    Type.Literal('edge_cache_disabled'),
                    Type.Literal('edge_cache_purged'),
                    Type.Literal('auto_deploy_disabled'),
                    Type.Literal('auto_deploy_enabled'),
                    Type.Literal('postgres_available'),
                    Type.Literal('postgres_backup_completed'),
                    Type.Literal('postgres_backup_failed'),
                    Type.Literal('postgres_backup_started'),
                    Type.Literal('postgres_cluster_leader_changed'),
                    Type.Literal('postgres_connection_pool_changed'),
                    Type.Literal('postgres_connection_pool_enabled_changed'),
                    Type.Literal('postgres_created'),
                    Type.Literal('postgres_disk_size_changed'),
                    Type.Literal('postgres_disk_autoscaling_enabled_changed'),
                    Type.Literal('postgres_ha_status_changed'),
                    Type.Literal('postgres_restarted'),
                    Type.Literal('postgres_unavailable'),
                    Type.Literal('postgres_upgrade_failed'),
                    Type.Literal('postgres_upgrade_started'),
                    Type.Literal('postgres_upgrade_succeeded'),
                    Type.Literal('postgres_restore_failed'),
                    Type.Literal('postgres_restore_succeeded'),
                    Type.Literal('postgres_read_replicas_changed'),
                    Type.Literal('postgres_pitr_checkpoint_started'),
                    Type.Literal('postgres_pitr_checkpoint_failed'),
                    Type.Literal('postgres_pitr_checkpoint_completed'),
                    Type.Literal('postgres_read_replica_stale'),
                    Type.Literal('postgres_wal_archive_failed'),
                    Type.Literal('key_value_available'),
                    Type.Literal('key_value_config_restart'),
                    Type.Literal('key_value_unhealthy'),
                  ]),
                  details: Type.Union([
                    Type.Union([
                      Type.Object({
                        buildId: Type.String({
                          description:
                            'The build published by the build source that could not be fetched.',
                        }),
                        message: Type.String(),
                      }),
                      Type.Object({
                        fromBuildSourceId: Type.Optional(
                          Type.String({
                            description:
                              'The previously linked build source. Absent when the service was newly attached.',
                          }),
                        ),
                        toBuildSourceId: Type.Optional(
                          Type.String({
                            description:
                              'The newly linked build source. Absent when the service was detached.',
                          }),
                        ),
                      }),
                      Type.Object({
                        fromConfig: Type.Optional(
                          Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
                        ),
                        toConfig:
                          Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
                      }),
                      Type.Object({ fromInstances: Type.Integer(), toInstances: Type.Integer() }),
                      Type.Object({
                        fromInstances: Type.Integer(),
                        toInstances: Type.Integer(),
                        currentCPU: Type.Optional(Type.Integer()),
                        targetCPU: Type.Optional(Type.Integer()),
                        currentMemory: Type.Optional(Type.Integer()),
                        targetMemory: Type.Optional(Type.Integer()),
                      }),
                      Type.Object({ deletedBranch: Type.String(), newBranch: Type.String() }),
                      Type.Object({
                        buildId: Type.String(),
                        buildStatus: Type.Union([
                          Type.Literal('succeeded'),
                          Type.Literal('failed'),
                          Type.Literal('canceled'),
                        ]),
                        reason: Type.Object({
                          buildFailed: Type.Optional(
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
                          ),
                          newBuild: Type.Optional(Type.Object({ id: Type.String() })),
                          newDeploy: Type.Optional(
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReasonPropertiesNewBuild,
                          ),
                          failure: Type.Optional(
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                          ),
                        }),
                        status: Type.Integer({ deprecated: true }),
                      }),
                      Type.Object({
                        buildId: Type.String(),
                        trigger: Type.Object({
                          firstBuild: Type.Boolean({
                            description: 'Deploy was triggered by service creation',
                          }),
                          envUpdated: Type.Boolean({
                            description: 'Deploy was triggered by an environment update',
                          }),
                          manual: Type.Boolean({
                            description: 'Deploy was triggered manually from the dashboard',
                          }),
                          user: Type.Optional(
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                          ),
                          updatedProperty: Type.Optional(
                            Type.String({
                              description: 'Updated property that triggered the deploy',
                            }),
                          ),
                          newCommit: Type.Optional(
                            Type.String({ description: 'Commit that triggered the deploy' }),
                          ),
                          deployedByRender: Type.Boolean({
                            description: 'Deploy was triggered by Render',
                          }),
                          clearCache: Type.Boolean({
                            description: 'Whether the cache was cleared for the deploy',
                          }),
                          rollback: Type.Boolean({
                            description: 'Whether the deploy was triggered by a rollback',
                          }),
                          rollbackTargetDeployId: Type.Optional(
                            Type.String({ description: 'Deploy ID that was rolled back to' }),
                          ),
                        }),
                      }),
                      Type.Object({
                        id: Type.String({ description: 'the commit id' }),
                        url: Type.String({ description: 'the commit url' }),
                      }),
                      Type.Object({
                        cronJobRunId: Type.String(),
                        status: Type.Union([
                          Type.Literal('canceled'),
                          Type.Literal('pending'),
                          Type.Literal('successful'),
                          Type.Literal('unsuccessful'),
                        ]),
                        reason: Type.Optional(
                          Type.Object({
                            evicted: Type.Boolean(),
                            evictionReason: Type.Optional(
                              Type.String({
                                description: 'Details about why the application was evicted.',
                              }),
                            ),
                            nonZeroExit: Type.Optional(
                              Type.Integer({
                                description:
                                  'If present, the application exited with the specified non-zero status.',
                              }),
                            ),
                            earlyExit: Type.Optional(
                              Type.Boolean({
                                description:
                                  'If true, the application exited early. Services besides cron jobs should not exit unless receiving a `SIGTERM` signal from Render.',
                              }),
                            ),
                            oomKilled: Type.Optional(Type.Object({ memoryLimit: Type.String() })),
                            timedOutSeconds: Type.Optional(Type.Integer()),
                            unhealthy: Type.Optional(Type.String()),
                            timedOutReason: Type.Optional(Type.String()),
                          }),
                        ),
                        user: Type.Optional(
                          Type.Object(
                            { id: Type.String(), email: Type.String() },
                            { description: 'User who triggered the action' },
                          ),
                        ),
                      }),
                      Type.Object({ cronJobRunId: Type.String() }),
                      Type.Object({
                        deployId: Type.String(),
                        reason:
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
                        deployStatus:
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
                        status: Type.Integer({ deprecated: true }),
                        buildId: Type.Optional(
                          Type.String({
                            description:
                              "Set when the deploy shipped a build published by the service's linked build source.",
                          }),
                        ),
                      }),
                      Type.Object({
                        deployId: Type.String(),
                        trigger:
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
                        buildId: Type.Optional(
                          Type.String({
                            description:
                              "Set when the deploy ships a build published by the service's linked build source.",
                          }),
                        ),
                      }),
                      Type.Object({
                        diskId: Paths1disks1DiskIdParameters0Schema,
                        sizeGB: Type.Integer(),
                      }),
                      Type.Object({
                        diskId: Paths1disks1DiskIdParameters0Schema,
                        fromSizeGB: Type.Integer(),
                        toSizeGB: Type.Integer(),
                      }),
                      Type.Object({ diskId: Paths1disks1DiskIdParameters0Schema }),
                      Type.Object({
                        diskId: Paths1disks1DiskIdParameters0Schema,
                        instanceId: Type.Optional(
                          Type.String({
                            description:
                              'The instance whose disk was restored, when the restore named one. A service instance ID, or the service ID for an older single disk.',
                          }),
                        ),
                        snapshotCreatedAt: Type.Optional(
                          Type.String({
                            format: 'date-time',
                            description: 'When the restored snapshot was taken',
                          }),
                        ),
                        triggeredByUser: Type.Union([Type.String(), Type.Null()]),
                      }),
                      Type.Object({
                        diskId: Paths1disks1DiskIdParameters0Schema,
                        diskName: Type.String(),
                        mountPath: Type.String(),
                        usagePercent: Type.Number(),
                        thresholdPercent: Type.Number(),
                      }),
                      Type.Object({
                        diskId: Paths1disks1DiskIdParameters0Schema,
                        diskName: Type.String(),
                        mountPath: Type.String(),
                        usagePercent: Type.Number(),
                        thresholdPercent: Type.Number(),
                      }),
                      Type.Object({ message: Type.String(), imageURL: Type.String() }),
                      Type.Object({ deployId: Type.String() }),
                      Type.Object({ deployId: Type.String() }),
                      Type.Object({ fromInstances: Type.Integer(), toInstances: Type.Integer() }),
                      Type.Object({
                        jobId: Paths1services1ServiceId1jobs1JobIdParameters1Schema,
                        status: Paths1services1ServiceId1jobsGetParameters2SchemaItems,
                        reason: Type.Optional(
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                        ),
                      }),
                      Type.Object({ enabled: Type.Boolean() }),
                      Type.Object({ fromURI: Type.String(), toURI: Type.String() }),
                      Type.Object({}),
                      Type.Object({
                        trigger: Type.Object({
                          user: Type.Optional(
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                          ),
                          manual: Type.Boolean({
                            description: 'Maintenance was triggered manually',
                          }),
                          startedByRender: Type.Boolean({
                            description: 'Maintenance was triggered by Render',
                          }),
                        }),
                      }),
                      Type.Object({
                        buildId: Type.String(),
                        trigger:
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf7PropertiesTrigger,
                      }),
                      Type.Object({ from: Type.String(), to: Type.String() }),
                      Type.Object({
                        deployCommandExecutionId: Type.String(),
                        deployId: Type.String(),
                        preDeployStatus:
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesBuildStatus,
                        reason:
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf6PropertiesReason,
                        status: Type.Integer({ deprecated: true }),
                      }),
                      Type.Object({
                        deployCommandExecutionId: Type.String(),
                        deployId: Type.String(),
                      }),
                      Type.Object({}),
                      Type.Object({
                        instanceID: Type.Optional(
                          Type.String({
                            pattern: '^srv-[0-9a-z]{20}-[0-9a-z]{5}$',
                            examples: ['srv-d0cjkelq67qs70c2pugg-sbpkm'],
                          }),
                        ),
                        reason: Type.Optional(
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesReason,
                        ),
                      }),
                      Type.Object({}),
                      Type.Object({ triggeredByUser: Type.Union([Type.String(), Type.Null()]) }),
                      Type.Object({}),
                      Type.Object({}),
                      Type.Object({
                        actor: Type.String(),
                        suspendedByUser: Type.Optional(
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        ),
                      }),
                      Type.Object({
                        actor: Type.String(),
                        resumedByUser: Type.Optional(
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        ),
                      }),
                      Type.Object({}),
                      Type.Object({ trigger: Type.String() }),
                      Type.Object({
                        trigger: Type.Object({
                          manual: Type.Boolean({
                            description:
                              'Edge Cache change was triggered manually from the dashboard',
                          }),
                          user: Type.Optional(
                            Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                          ),
                          system: Type.Boolean({
                            description: 'Edge Cache Change was triggered by Render',
                          }),
                        }),
                      }),
                      Type.Object({
                        trigger:
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
                      }),
                      Type.Object({
                        trigger:
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf42PropertiesTrigger,
                      }),
                      Type.Object({
                        reason: Type.String({
                          description:
                            'Why auto-deploy was disabled (manual_deploy, rollback, or setting_change)',
                        }),
                        fromTrigger: Type.Optional(Type.Unknown()),
                      }),
                      Type.Object({ newTrigger: Type.Optional(Type.Unknown()) }),
                    ]),
                    Type.Union([
                      Type.Object({}),
                      Type.Object({}),
                      Type.Object({}),
                      Type.Object({}),
                      Type.Object({ leaderId: Type.Optional(Type.String()) }),
                      Type.Object({
                        user: Type.Optional(
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        ),
                        from: Type.String(),
                        to: Type.String(),
                      }),
                      Type.Object({
                        user: Type.Optional(
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        ),
                        enabled: Type.Boolean(),
                      }),
                      Type.Object({
                        user: Type.Optional(
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        ),
                      }),
                      Type.Object({
                        user: Type.Optional(
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        ),
                        fromDiskSize: Type.Integer(),
                        toDiskSize: Type.Integer(),
                      }),
                      Type.Object({ fromStatus: Type.String(), toStatus: Type.String() }),
                      Type.Object({ fromReplicas: Type.Integer(), toReplicas: Type.Integer() }),
                      Type.Object({
                        user: Type.Optional(
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        ),
                      }),
                      Type.Object({}),
                      Type.Object({ fromVersion: Type.String(), toVersion: Type.String() }),
                      Type.Object({
                        user: Type.Optional(
                          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0OneOf9PropertiesUser,
                        ),
                        fromVersion: Type.String(),
                        toVersion: Type.String(),
                      }),
                      Type.Object({ fromVersion: Type.String(), toVersion: Type.String() }),
                      Type.Object({}),
                      Type.Object({}),
                      Type.Object({}),
                      Type.Object({}),
                    ]),
                    Type.Union([
                      Type.Object({}),
                      Type.Object({ reason: Type.String(), message: Type.String() }),
                      Type.Object({}),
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
    toStandardSchemaV1(
      Type.Object({
        eventId: Type.String({
          pattern: '^evt-[0-9a-z]{20}$',
          examples: ['evt-cph1rs3idesc73a2b2mg'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
