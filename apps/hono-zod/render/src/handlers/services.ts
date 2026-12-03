import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ServiceTypeSchema),
          )
          .exactOptional(),
        environmentId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        env: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ServiceRuntimeSchema),
          )
          .exactOptional(),
        region: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(RegionSchema),
          )
          .exactOptional(),
        suspended: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['suspended', 'not_suspended'])),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ownerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includePreviews: z.stringbool().default(true).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/services', sValidator('json', ServicePOSTSchema), (c) => { throw new Error('Not implemented') })
  .get('/services/:serviceId', sValidator('param', z.object({ serviceId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/services/:serviceId',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/services/:serviceId',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator('json', ServicePATCHSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/cache/purge',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/deploys',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator(
      'query',
      z.object({
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(DeployStatusSchema),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        finishedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        finishedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/deploys',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator(
      'json',
      z.object({
        buildId: z
          .string()
          .meta({
            description:
              'The ID of the build to deploy. Cannot be combined with `commitId`, `imageUrl`, or `deployMode`.\n',
          })
          .exactOptional(),
        clearCache: z
          .enum(['clear', 'do_not_clear'])
          .default('do_not_clear')
          .meta({
            description:
              "If `clear`, Render clears the service's build cache before deploying. This can be useful if you're experiencing issues with your build.",
          })
          .exactOptional(),
        commitId: z
          .string()
          .meta({
            description:
              "The SHA of a specific Git commit to deploy for a service. Defaults to the latest commit on the service's connected branch. Cannot be combined with `buildId`, `imageUrl`, or `deployMode: deploy_only`.\n\nNote that deploying a specific commit with this endpoint does not disable autodeploys for the service.\n\nYou can toggle autodeploys for your service with the [Update service](https://api-docs.render.com/reference/update-service) endpoint or in the Render Dashboard.\n\nNot supported for cron jobs.\n",
          })
          .exactOptional(),
        imageUrl: z
          .string()
          .meta({
            description:
              'The URL of the image to deploy for an image-backed service. Cannot be combined with `buildId`, `commitId`, or `deployMode: deploy_only`.\n\nThe host, repository, and image name all must match the currently configured image for the service.\n',
          })
          .exactOptional(),
        deployMode: DeployModeSchema.meta({
          description:
            'Deployment mode controlling build and deploy behavior.\n\nDefaults to `build_and_deploy` when not specified.\n\n**Validation:** `deployMode` cannot be combined with `buildId`. `deploy_only` cannot be combined with `commitId`, `imageUrl`, or `clearCache`.\n',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/deploys/:deployId',
    sValidator('param', z.object({ serviceId: z.string(), deployId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/deploys/:deployId/cancel',
    sValidator('param', z.object({ serviceId: z.string(), deployId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/rollback',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator(
      'json',
      z.object({
        deployId: z.string().meta({ description: 'The ID of the deploy to roll back to' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/env-vars',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/env-vars',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator(
      'json',
      z.array(
        z.xor([
          z.object({ key: z.string(), value: z.string() }),
          z.object({
            key: z.string(),
            generateValue: z
              .boolean()
              .meta({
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
    sValidator('param', z.object({ serviceId: z.string(), envVarKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/env-vars/:envVarKey',
    sValidator('param', z.object({ serviceId: z.string(), envVarKey: z.string() })),
    sValidator('json', AddUpdateEnvVarInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/env-vars/:envVarKey',
    sValidator('param', z.object({ serviceId: z.string(), envVarKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/secret-files',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/secret-files',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator('json', z.array(z.object({ name: z.string(), content: z.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/secret-files/:envVarKey',
    sValidator('param', z.object({ serviceId: z.string(), envVarKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/secret-files/:envVarKey',
    sValidator('param', z.object({ serviceId: z.string(), envVarKey: z.string() })),
    sValidator('json', z.object({ content: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/secret-files/:envVarKey',
    sValidator('param', z.object({ serviceId: z.string(), envVarKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/events',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z
          .union([
            z.enum([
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
            ]),
          ])
          .exactOptional(),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/headers',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator(
      'query',
      z.object({
        path: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        value: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/headers',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator('json', z.array(HeaderInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/headers',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator('json', HeaderInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/headers/:headerId',
    sValidator('param', z.object({ serviceId: z.string(), headerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/routes',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['redirect', 'rewrite'])),
          )
          .exactOptional(),
        source: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        destination: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/routes',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator('json', z.array(RoutePutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/routes',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator('json', RoutePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/routes/:routeId',
    sValidator('param', z.object({ serviceId: z.string(), routeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/services/:serviceId/routes/:routeId',
    sValidator('param', z.object({ serviceId: z.string(), routeId: z.string() })),
    sValidator('json', RoutePatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/custom-domains',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        domainType: z.enum(['apex', 'subdomain']).exactOptional(),
        verificationStatus: z.enum(['verified', 'unverified']).exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/custom-domains',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator('json', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/custom-domains/:customDomainNameOrID',
    sValidator('param', z.object({ serviceId: z.string(), customDomainNameOrID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/custom-domains/:customDomainNameOrID',
    sValidator('param', z.object({ serviceId: z.string(), customDomainNameOrID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/custom-domains/:customDomainNameOrID/verify',
    sValidator('param', z.object({ serviceId: z.string(), customDomainNameOrID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/suspend',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/resume',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/restart',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/scale',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator('json', z.object({ numInstances: z.int().meta({ examples: [3] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/autoscaling',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator(
      'json',
      z.object({
        enabled: z.boolean().default(false),
        min: z.int().meta({ description: 'The minimum number of instances for the service' }),
        max: z.int().meta({ description: 'The maximum number of instances for the service' }),
        criteria: z.object({
          cpu: z.object({
            enabled: z.boolean().default(false),
            percentage: z
              .int()
              .meta({
                description:
                  'Determines when your service will be scaled. If the average resource utilization is significantly above/below the target, we will increase/decrease the number of instances.\n',
              }),
          }),
          memory: z.lazy(
            () =>
              Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchemaPropertiesCriteriaPropertiesCpu,
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/autoscaling',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/preview',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator('json', PreviewInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/jobs',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['pending', 'running', 'succeeded', 'failed', 'canceled'])),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        startedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        startedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        finishedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        finishedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/jobs',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator('json', z.object({ startCommand: z.string(), planId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/jobs/:jobId',
    sValidator(
      'param',
      z.object({
        serviceId: z.string(),
        jobId: z
          .string()
          .regex(/^job-[0-9a-z]{20}$/)
          .meta({ examples: ['job-cph1rs3idesc73a2b2mg'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/jobs/:jobId/cancel',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/instances',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/outbound-ips',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
