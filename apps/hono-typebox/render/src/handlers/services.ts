import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ServicePOSTSchema,
  ServicePATCHSchema,
  AddUpdateEnvVarInputSchema,
  PreviewInputSchema,
  HeaderInputSchema,
  RoutePostSchema,
  RoutePatchSchema,
  RoutePutSchema,
  ServiceTypeSchema,
  ServiceRuntimeSchema,
  RegionSchema,
  DeployStatusSchema,
  DeployModeSchema,
} from '../components'

export const servicesHandler = new Hono()
  .get(
    '/services',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.Array(Type.String())),
        type: Type.Optional(Type.Array(ServiceTypeSchema)),
        environmentId: Type.Optional(Type.Array(Type.String())),
        env: Type.Optional(Type.Array(ServiceRuntimeSchema)),
        region: Type.Optional(Type.Array(RegionSchema)),
        suspended: Type.Optional(
          Type.Array(Type.Union([Type.Literal('suspended'), Type.Literal('not_suspended')])),
        ),
        createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
        createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
        updatedBefore: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
        ownerId: Type.Optional(Type.Array(Type.String())),
        includePreviews: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/services', tbValidator('json', ServicePOSTSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/services/:serviceId',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/services/:serviceId',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator('json', ServicePATCHSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/cache/purge',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/deploys',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.Array(DeployStatusSchema)),
        createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
        createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
        updatedBefore: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
        finishedBefore: Type.Optional(Type.String({ format: 'date-time' })),
        finishedAfter: Type.Optional(Type.String({ format: 'date-time' })),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/deploys',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        buildId: Type.Optional(
          Type.String({
            description:
              'The ID of the build to deploy. Cannot be combined with `commitId`, `imageUrl`, or `deployMode`.\n',
          }),
        ),
        clearCache: Type.Optional(
          Type.Union([Type.Literal('clear'), Type.Literal('do_not_clear')], {
            description:
              "If `clear`, Render clears the service's build cache before deploying. This can be useful if you're experiencing issues with your build.",
            default: 'do_not_clear',
          }),
        ),
        commitId: Type.Optional(
          Type.String({
            description:
              "The SHA of a specific Git commit to deploy for a service. Defaults to the latest commit on the service's connected branch. Cannot be combined with `buildId`, `imageUrl`, or `deployMode: deploy_only`.\n\nNote that deploying a specific commit with this endpoint does not disable autodeploys for the service.\n\nYou can toggle autodeploys for your service with the [Update service](https://api-docs.render.com/reference/update-service) endpoint or in the Render Dashboard.\n\nNot supported for cron jobs.\n",
          }),
        ),
        imageUrl: Type.Optional(
          Type.String({
            description:
              'The URL of the image to deploy for an image-backed service. Cannot be combined with `buildId`, `commitId`, or `deployMode: deploy_only`.\n\nThe host, repository, and image name all must match the currently configured image for the service.\n',
          }),
        ),
        deployMode: Type.Optional(DeployModeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/deploys/:deployId',
    tbValidator('param', Type.Object({ serviceId: Type.String(), deployId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/deploys/:deployId/cancel',
    tbValidator('param', Type.Object({ serviceId: Type.String(), deployId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/rollback',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        deployId: Type.String({ description: 'The ID of the deploy to roll back to' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/env-vars',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/env-vars',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator(
      'json',
      Type.Array(
        Type.Union([
          Type.Object({ key: Type.String(), value: Type.String() }),
          Type.Object({
            key: Type.String(),
            generateValue: Type.Boolean({
              description:
                'If true, Render generates a strong random value for this environment variable on creation. Cannot be combined with `value`.',
            }),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/env-vars/:envVarKey',
    tbValidator('param', Type.Object({ serviceId: Type.String(), envVarKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/env-vars/:envVarKey',
    tbValidator('param', Type.Object({ serviceId: Type.String(), envVarKey: Type.String() })),
    tbValidator('json', AddUpdateEnvVarInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/env-vars/:envVarKey',
    tbValidator('param', Type.Object({ serviceId: Type.String(), envVarKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/secret-files',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/secret-files',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator('json', Type.Array(Type.Object({ name: Type.String(), content: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/secret-files/:envVarKey',
    tbValidator('param', Type.Object({ serviceId: Type.String(), envVarKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/secret-files/:envVarKey',
    tbValidator('param', Type.Object({ serviceId: Type.String(), envVarKey: Type.String() })),
    tbValidator('json', Type.Object({ content: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/secret-files/:envVarKey',
    tbValidator('param', Type.Object({ serviceId: Type.String(), envVarKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/events',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([
            Type.Union([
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
              Type.Literal('service_disk_usage_high'),
              Type.Literal('service_disk_usage_recovered'),
              Type.Literal('image_pull_failed'),
              Type.Literal('initial_deploy_hook_ended'),
              Type.Literal('initial_deploy_hook_started'),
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
              Type.Literal('suspender_added'),
              Type.Literal('suspender_removed'),
              Type.Literal('zero_downtime_redeploy_ended'),
              Type.Literal('zero_downtime_redeploy_started'),
              Type.Literal('auto_deploy_disabled'),
              Type.Literal('auto_deploy_enabled'),
            ]),
          ]),
        ),
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/headers',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        path: Type.Optional(Type.Array(Type.String())),
        name: Type.Optional(Type.Array(Type.String())),
        value: Type.Optional(Type.Array(Type.String())),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/headers',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator('json', Type.Array(HeaderInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/headers',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator('json', HeaderInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/headers/:headerId',
    tbValidator('param', Type.Object({ serviceId: Type.String(), headerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/routes',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Array(Type.Union([Type.Literal('redirect'), Type.Literal('rewrite')])),
        ),
        source: Type.Optional(Type.Array(Type.String())),
        destination: Type.Optional(Type.Array(Type.String())),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/routes',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator('json', Type.Array(RoutePutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/routes',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator('json', RoutePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/routes/:routeId',
    tbValidator('param', Type.Object({ serviceId: Type.String(), routeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/services/:serviceId/routes/:routeId',
    tbValidator('param', Type.Object({ serviceId: Type.String(), routeId: Type.String() })),
    tbValidator('json', RoutePatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/custom-domains',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(Type.Array(Type.String())),
        domainType: Type.Optional(Type.Union([Type.Literal('apex'), Type.Literal('subdomain')])),
        verificationStatus: Type.Optional(
          Type.Union([Type.Literal('verified'), Type.Literal('unverified')]),
        ),
        createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
        createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/custom-domains',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator('json', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/custom-domains/:customDomainNameOrID',
    tbValidator(
      'param',
      Type.Object({ serviceId: Type.String(), customDomainNameOrID: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/custom-domains/:customDomainNameOrID',
    tbValidator(
      'param',
      Type.Object({ serviceId: Type.String(), customDomainNameOrID: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/custom-domains/:customDomainNameOrID/verify',
    tbValidator(
      'param',
      Type.Object({ serviceId: Type.String(), customDomainNameOrID: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/suspend',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/resume',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/restart',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/scale',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator('json', Type.Object({ numInstances: Type.Integer({ examples: [3] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/autoscaling',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        enabled: Type.Optional(Type.Boolean({ default: false })),
        min: Type.Integer({ description: 'The minimum number of instances for the service' }),
        max: Type.Integer({ description: 'The maximum number of instances for the service' }),
        criteria: Type.Object({
          cpu: Type.Object({
            enabled: Type.Optional(Type.Boolean({ default: false })),
            percentage: Type.Integer({
              description:
                'Determines when your service will be scaled. If the average resource utilization is significantly above/below the target, we will increase/decrease the number of instances.\n',
            }),
          }),
          memory:
            Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchemaPropertiesCriteriaPropertiesCpu,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/autoscaling',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/preview',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator('json', PreviewInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/jobs',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('pending'),
              Type.Literal('running'),
              Type.Literal('succeeded'),
              Type.Literal('failed'),
              Type.Literal('canceled'),
            ]),
          ),
        ),
        createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
        createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
        startedBefore: Type.Optional(Type.String({ format: 'date-time' })),
        startedAfter: Type.Optional(Type.String({ format: 'date-time' })),
        finishedBefore: Type.Optional(Type.String({ format: 'date-time' })),
        finishedAfter: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/jobs',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ startCommand: Type.String(), planId: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/jobs/:jobId',
    tbValidator(
      'param',
      Type.Object({
        serviceId: Type.String(),
        jobId: Type.String({
          pattern: '^job-[0-9a-z]{20}$',
          examples: ['job-cph1rs3idesc73a2b2mg'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/jobs/:jobId/cancel',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/instances',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/outbound-ips',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
