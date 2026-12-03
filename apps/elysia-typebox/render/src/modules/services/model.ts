import { t, type UnwrapSchema } from 'elysia'
import {
  DeployModeSchema,
  CustomDomainSchema,
  CustomDomainWithCursorSchema,
  EnvVarWithCursorSchema,
  HeaderSchema,
  HeaderInputSchema,
  HeaderWithCursorSchema,
  JobWithCursorSchema,
  RouteSchema,
  RoutePutSchema,
  RouteWithCursorSchema,
  SecretFileWithCursorSchema,
  ServiceEventWithCursorSchema,
  ServiceInstanceSchema,
} from '../../components/schemas'

export const ServicesModel = {
  listServicesQuery: t.Object({
    name: t.Optional(t.Array(t.String())),
    type: t.Optional(
      t.Array(
        t.UnionEnum(
          ['static_site', 'web_service', 'private_service', 'background_worker', 'cron_job'],
          { default: undefined },
        ),
      ),
    ),
    environmentId: t.Optional(t.Array(t.String())),
    env: t.Optional(
      t.Array(
        t.UnionEnum(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust', 'image'], {
          description: 'Runtime',
          default: undefined,
        }),
      ),
    ),
    region: t.Optional(
      t.Array(
        t.UnionEnum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'], {
          description: 'Defaults to "oregon"',
          default: 'oregon',
        }),
      ),
    ),
    suspended: t.Optional(
      t.Array(t.UnionEnum(['suspended', 'not_suspended'], { default: undefined })),
    ),
    createdBefore: t.Optional(t.Date()),
    createdAfter: t.Optional(t.Date()),
    updatedBefore: t.Optional(t.Date()),
    updatedAfter: t.Optional(t.Date()),
    ownerId: t.Optional(t.Array(t.String())),
    includePreviews: t.Optional(t.Boolean({ default: true })),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  retrieveServiceParams: t.Object({ serviceId: t.String() }),
  deleteServiceParams: t.Object({ serviceId: t.String() }),
  updateServiceParams: t.Object({ serviceId: t.String() }),
  purgeCacheParams: t.Object({ serviceId: t.String() }),
  listDeploysParams: t.Object({ serviceId: t.String() }),
  listDeploysQuery: t.Object({
    status: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'created',
            'queued',
            'build_in_progress',
            'update_in_progress',
            'live',
            'deactivated',
            'build_failed',
            'update_failed',
            'canceled',
            'pre_deploy_in_progress',
            'pre_deploy_failed',
          ],
          { default: undefined },
        ),
      ),
    ),
    createdBefore: t.Optional(t.Date()),
    createdAfter: t.Optional(t.Date()),
    updatedBefore: t.Optional(t.Date()),
    updatedAfter: t.Optional(t.Date()),
    finishedBefore: t.Optional(t.Date()),
    finishedAfter: t.Optional(t.Date()),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  createDeployParams: t.Object({ serviceId: t.String() }),
  createDeployBody: t.Object({
    buildId: t.Optional(
      t.String({
        description:
          'The ID of the build to deploy. Cannot be combined with `commitId`, `imageUrl`, or `deployMode`.\n',
      }),
    ),
    clearCache: t.Optional(
      t.UnionEnum(['clear', 'do_not_clear'], {
        description:
          "If `clear`, Render clears the service's build cache before deploying. This can be useful if you're experiencing issues with your build.",
        default: 'do_not_clear',
      }),
    ),
    commitId: t.Optional(
      t.String({
        description:
          "The SHA of a specific Git commit to deploy for a service. Defaults to the latest commit on the service's connected branch. Cannot be combined with `buildId`, `imageUrl`, or `deployMode: deploy_only`.\n\nNote that deploying a specific commit with this endpoint does not disable autodeploys for the service.\n\nYou can toggle autodeploys for your service with the [Update service](https://api-docs.render.com/reference/update-service) endpoint or in the Render Dashboard.\n\nNot supported for cron jobs.\n",
      }),
    ),
    imageUrl: t.Optional(
      t.String({
        description:
          'The URL of the image to deploy for an image-backed service. Cannot be combined with `buildId`, `commitId`, or `deployMode: deploy_only`.\n\nThe host, repository, and image name all must match the currently configured image for the service.\n',
      }),
    ),
    deployMode: t.Optional(DeployModeSchema),
  }),
  retrieveDeployParams: t.Object({ serviceId: t.String(), deployId: t.String() }),
  cancelDeployParams: t.Object({ serviceId: t.String(), deployId: t.String() }),
  rollbackDeployParams: t.Object({ serviceId: t.String() }),
  rollbackDeployBody: t.Object({
    deployId: t.String({ description: 'The ID of the deploy to roll back to' }),
  }),
  getEnvVarsForServiceParams: t.Object({ serviceId: t.String() }),
  getEnvVarsForServiceQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  getEnvVarsForServiceResponse200: t.Array(EnvVarWithCursorSchema),
  updateEnvVarsForServiceParams: t.Object({ serviceId: t.String() }),
  updateEnvVarsForServiceBody: t.Array(
    t.Union([
      t.Object({ key: t.String(), value: t.String() }),
      t.Object({
        key: t.String(),
        generateValue: t.Boolean({
          description:
            'If true, Render generates a strong random value for this environment variable on creation. Cannot be combined with `value`.',
        }),
      }),
    ]),
  ),
  updateEnvVarsForServiceResponse200: t.Array(EnvVarWithCursorSchema),
  retrieveEnvVarParams: t.Object({ serviceId: t.String(), envVarKey: t.String() }),
  updateEnvVarParams: t.Object({ serviceId: t.String(), envVarKey: t.String() }),
  deleteEnvVarParams: t.Object({ serviceId: t.String(), envVarKey: t.String() }),
  listSecretFilesForServiceParams: t.Object({ serviceId: t.String() }),
  listSecretFilesForServiceQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listSecretFilesForServiceResponse200: t.Array(SecretFileWithCursorSchema),
  updateSecretFilesForServiceParams: t.Object({ serviceId: t.String() }),
  updateSecretFilesForServiceBody: t.Array(t.Object({ name: t.String(), content: t.String() })),
  updateSecretFilesForServiceResponse200: t.Array(SecretFileWithCursorSchema),
  retrieveSecretFileParams: t.Object({ serviceId: t.String(), envVarKey: t.String() }),
  addOrUpdateSecretFileParams: t.Object({ serviceId: t.String(), envVarKey: t.String() }),
  addOrUpdateSecretFileBody: t.Object({ content: t.Optional(t.String()) }),
  deleteSecretFileParams: t.Object({ serviceId: t.String(), envVarKey: t.String() }),
  listEventsParams: t.Object({ serviceId: t.String() }),
  listEventsQuery: t.Object({
    type: t.Optional(
      t.UnionEnum(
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
      ),
    ),
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listEventsResponse200: t.Array(ServiceEventWithCursorSchema),
  listHeadersParams: t.Object({ serviceId: t.String() }),
  listHeadersQuery: t.Object({
    path: t.Optional(t.Array(t.String())),
    name: t.Optional(t.Array(t.String())),
    value: t.Optional(t.Array(t.String())),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listHeadersResponse200: t.Array(HeaderWithCursorSchema),
  updateHeadersParams: t.Object({ serviceId: t.String() }),
  updateHeadersBody: t.Array(HeaderInputSchema),
  updateHeadersResponse200: t.Array(HeaderSchema),
  addHeadersParams: t.Object({ serviceId: t.String() }),
  addHeadersResponse201: t.Object({ headers: t.Optional(HeaderSchema) }),
  deleteHeaderParams: t.Object({ serviceId: t.String(), headerId: t.String() }),
  listRoutesParams: t.Object({ serviceId: t.String() }),
  listRoutesQuery: t.Object({
    type: t.Optional(t.Array(t.UnionEnum(['redirect', 'rewrite'], { default: undefined }))),
    source: t.Optional(t.Array(t.String())),
    destination: t.Optional(t.Array(t.String())),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listRoutesResponse200: t.Array(RouteWithCursorSchema),
  putRoutesParams: t.Object({ serviceId: t.String() }),
  putRoutesBody: t.Array(RoutePutSchema),
  putRoutesResponse200: t.Array(RouteSchema),
  addRouteParams: t.Object({ serviceId: t.String() }),
  deleteRouteParams: t.Object({ serviceId: t.String(), routeId: t.String() }),
  patchRouteParams: t.Object({ serviceId: t.String(), routeId: t.String() }),
  patchRouteResponse200: t.Object({ headers: t.Optional(RouteSchema) }),
  listCustomDomainsParams: t.Object({ serviceId: t.String() }),
  listCustomDomainsQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
    name: t.Optional(t.Array(t.String())),
    domainType: t.Optional(t.UnionEnum(['apex', 'subdomain'], { default: undefined })),
    verificationStatus: t.Optional(t.UnionEnum(['verified', 'unverified'], { default: undefined })),
    createdBefore: t.Optional(t.Date()),
    createdAfter: t.Optional(t.Date()),
  }),
  listCustomDomainsResponse200: t.Array(CustomDomainWithCursorSchema),
  createCustomDomainParams: t.Object({ serviceId: t.String() }),
  createCustomDomainBody: t.Object({ name: t.String() }),
  createCustomDomainResponse201: t.Array(CustomDomainSchema),
  retrieveCustomDomainParams: t.Object({ serviceId: t.String(), customDomainNameOrID: t.String() }),
  deleteCustomDomainParams: t.Object({ serviceId: t.String(), customDomainNameOrID: t.String() }),
  refreshCustomDomainParams: t.Object({ serviceId: t.String(), customDomainNameOrID: t.String() }),
  suspendServiceParams: t.Object({ serviceId: t.String() }),
  resumeServiceParams: t.Object({ serviceId: t.String() }),
  restartServiceParams: t.Object({ serviceId: t.String() }),
  scaleServiceParams: t.Object({ serviceId: t.String() }),
  scaleServiceBody: t.Object({
    numInstances: t.Integer({ maximum: 9007199254740991, example: 3 }),
  }),
  autoscaleServiceParams: t.Object({ serviceId: t.String() }),
  autoscaleServiceBody: t.Object({
    enabled: t.Boolean({ default: false }),
    min: t.Integer({
      maximum: 9007199254740991,
      description: 'The minimum number of instances for the service',
    }),
    max: t.Integer({
      maximum: 9007199254740991,
      description: 'The maximum number of instances for the service',
    }),
    criteria: t.Object({
      cpu: t.Object({
        enabled: t.Boolean({ default: false }),
        percentage: t.Integer({
          maximum: 9007199254740991,
          description:
            'Determines when your service will be scaled. If the average resource utilization is significantly above/below the target, we will increase/decrease the number of instances.\n',
        }),
      }),
      memory: t.Unknown(),
    }),
  }),
  autoscaleServiceResponse200: t.Unknown(),
  deleteAutoscalingConfigParams: t.Object({ serviceId: t.String() }),
  previewServiceParams: t.Object({ serviceId: t.String() }),
  listJobParams: t.Object({ serviceId: t.String() }),
  listJobQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
    status: t.Optional(
      t.Array(
        t.UnionEnum(['pending', 'running', 'succeeded', 'failed', 'canceled'], {
          default: undefined,
        }),
      ),
    ),
    createdBefore: t.Optional(t.Date()),
    createdAfter: t.Optional(t.Date()),
    startedBefore: t.Optional(t.Date()),
    startedAfter: t.Optional(t.Date()),
    finishedBefore: t.Optional(t.Date()),
    finishedAfter: t.Optional(t.Date()),
  }),
  listJobResponse200: t.Array(JobWithCursorSchema),
  postJobParams: t.Object({ serviceId: t.String() }),
  postJobBody: t.Object({ startCommand: t.String(), planId: t.Optional(t.String()) }),
  postJobResponse201: t.Object({
    id: t.Unknown(),
    serviceId: t.String({ example: 'srv-xxxxx' }),
    startCommand: t.String({ example: "echo 'hello world'" }),
    planId: t.String({ example: 'plan-srv-004' }),
    status: t.Optional(t.Unknown()),
    createdAt: t.Date({ example: '2021-07-15T07:20:05.777035-07:00' }),
    startedAt: t.Optional(t.Date({ example: '2021-07-15T07:20:05.777035-07:00' })),
    finishedAt: t.Optional(t.Date({ example: '2021-07-15T07:20:05.777035-07:00' })),
  }),
  retrieveJobParams: t.Object({
    serviceId: t.String(),
    jobId: t.String({ pattern: '^job-[0-9a-z]{20}$', example: 'job-cph1rs3idesc73a2b2mg' }),
  }),
  retrieveJobResponse200: t.Unknown(),
  cancelJobParams: t.Object({ serviceId: t.String() }),
  cancelJobResponse200: t.Unknown(),
  listInstancesParams: t.Object({ serviceId: t.String() }),
  listInstancesResponse200: t.Array(ServiceInstanceSchema),
  retrieveServiceOutboundIpsParams: t.Object({ serviceId: t.String() }),
} as const

export type ServicesModel = {
  [k in keyof typeof ServicesModel]: UnwrapSchema<(typeof ServicesModel)[k]>
}
