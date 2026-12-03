import { t } from 'elysia'
import { RegionSchema, ServiceRuntimeSchema, ServiceTypeSchema } from './schemas'

export const CursorParamParamsSchema = t.String()

export const CustomDomainIdOrNameParamParamsSchema = t.String()

export const DeployIdParamParamsSchema = t.String()

export const LimitParamParamsSchema = t.Integer({
  minimum: 1,
  maximum: 100,
  description: 'Defaults to 20',
  default: 20,
})

export const AuditLogLimitParamParamsSchema = t.Integer({
  minimum: 1,
  maximum: 1000,
  description: 'Defaults to 20',
  default: 20,
})

export const OwnerIdPathParamParamsSchema = t.String()

export const RegionPathParamParamsSchema = RegionSchema

export const UserIdPathParamParamsSchema = t.String({
  pattern: '^usr-[0-9a-v]{20}$',
  example: 'usr-5k6m7n8p9q0r1s2t3u4v',
})

export const OwnerIdParamParamsSchema = t.Array(t.String())

export const WorkflowIdParamParamsSchema = t.Array(t.String())

export const WorkflowVersionIdParamParamsSchema = t.Array(t.String())

export const ResourceIdParamParamsSchema = t.Array(t.String())

export const ServiceIdParamParamsSchema = t.String()

export const CronJobIdParamParamsSchema = t.String()

export const ServiceIdsParamParamsSchema = t.Array(t.String())

export const StartTimeParamParamsSchema = t.Date({ example: '2021-06-17T08:15:30Z' })

export const EndTimeParamParamsSchema = t.Date({ example: '2021-06-17T08:30:30Z' })

export const NameParamParamsSchema = t.Array(t.String())

export const ServiceTypeParamParamsSchema = t.Array(ServiceTypeSchema)

export const EnvParamParamsSchema = t.Array(ServiceRuntimeSchema)

export const RuntimeParamParamsSchema = t.Array(ServiceRuntimeSchema)

export const RegionParamParamsSchema = t.Array(RegionSchema)

export const SuspendedParamParamsSchema = t.Array(
  t.UnionEnum(['suspended', 'not_suspended'], { default: undefined }),
)

export const CreatedBeforeParamParamsSchema = t.Date()

export const CreatedAfterParamParamsSchema = t.Date()

export const UpdatedBeforeParamParamsSchema = t.Date()

export const UpdatedAfterParamParamsSchema = t.Date()

export const ProjectIdParamParamsSchema = t.Array(t.String())

export const EnvironmentIdParamParamsSchema = t.Array(t.String())

export const IncludePreviewsParamParamsSchema = t.Boolean({ default: true })

export const IncludeReplicasParamParamsSchema = t.Boolean({ default: true })

export const EnvGroupIdParamParamsSchema = t.String()

export const EnvVarKeyParamParamsSchema = t.String()

export const SecretFileNameParamParamsSchema = t.String()

export const EventTypeParamParamsSchema = t.UnionEnum(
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
    'service_disk_usage_high',
    'service_disk_usage_recovered',
    'image_pull_failed',
    'initial_deploy_hook_ended',
    'initial_deploy_hook_started',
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
    'suspender_added',
    'suspender_removed',
    'zero_downtime_redeploy_ended',
    'zero_downtime_redeploy_started',
    'auto_deploy_disabled',
    'auto_deploy_enabled',
  ],
  { default: undefined },
)
