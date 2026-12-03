import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        name: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ServiceTypeSchema),
          ),
        ),
        environmentId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        env: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ServiceRuntimeSchema),
          ),
        ),
        region: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(RegionSchema),
          ),
        ),
        suspended: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['suspended', 'not_suspended'])),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        ownerId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        includePreviews: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/services', sValidator('json', ServicePOSTSchema), (c) => { throw new Error('Not implemented') })
  .get('/services/:serviceId', sValidator('param', v.object({ serviceId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/services/:serviceId',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/services/:serviceId',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator('json', ServicePATCHSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/cache/purge',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/deploys',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator(
      'query',
      v.object({
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(DeployStatusSchema),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        finishedBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        finishedAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/deploys',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator(
      'json',
      v.object({
        buildId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the build to deploy. Cannot be combined with `commitId`, `imageUrl`, or `deployMode`.\n',
            ),
          ),
        ),
        clearCache: v.pipe(
          v.optional(v.picklist(['clear', 'do_not_clear']), 'do_not_clear'),
          v.description(
            "If `clear`, Render clears the service's build cache before deploying. This can be useful if you're experiencing issues with your build.",
          ),
        ),
        commitId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The SHA of a specific Git commit to deploy for a service. Defaults to the latest commit on the service's connected branch. Cannot be combined with `buildId`, `imageUrl`, or `deployMode: deploy_only`.\n\nNote that deploying a specific commit with this endpoint does not disable autodeploys for the service.\n\nYou can toggle autodeploys for your service with the [Update service](https://api-docs.render.com/reference/update-service) endpoint or in the Render Dashboard.\n\nNot supported for cron jobs.\n",
            ),
          ),
        ),
        imageUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of the image to deploy for an image-backed service. Cannot be combined with `buildId`, `commitId`, or `deployMode: deploy_only`.\n\nThe host, repository, and image name all must match the currently configured image for the service.\n',
            ),
          ),
        ),
        deployMode: v.optional(
          v.pipe(
            DeployModeSchema,
            v.description(
              'Deployment mode controlling build and deploy behavior.\n\nDefaults to `build_and_deploy` when not specified.\n\n**Validation:** `deployMode` cannot be combined with `buildId`. `deploy_only` cannot be combined with `commitId`, `imageUrl`, or `clearCache`.\n',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/deploys/:deployId',
    sValidator('param', v.object({ serviceId: v.string(), deployId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/deploys/:deployId/cancel',
    sValidator('param', v.object({ serviceId: v.string(), deployId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/rollback',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator(
      'json',
      v.object({
        deployId: v.pipe(v.string(), v.description('The ID of the deploy to roll back to')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/env-vars',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/env-vars',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator(
      'json',
      v.array(
        v.union([
          v.object({ key: v.string(), value: v.string() }),
          v.object({
            key: v.string(),
            generateValue: v.pipe(
              v.boolean(),
              v.description(
                'If true, Render generates a strong random value for this environment variable on creation. Cannot be combined with `value`.',
              ),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/env-vars/:envVarKey',
    sValidator('param', v.object({ serviceId: v.string(), envVarKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/env-vars/:envVarKey',
    sValidator('param', v.object({ serviceId: v.string(), envVarKey: v.string() })),
    sValidator('json', AddUpdateEnvVarInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/env-vars/:envVarKey',
    sValidator('param', v.object({ serviceId: v.string(), envVarKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/secret-files',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/secret-files',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator('json', v.array(v.object({ name: v.string(), content: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/secret-files/:envVarKey',
    sValidator('param', v.object({ serviceId: v.string(), envVarKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/secret-files/:envVarKey',
    sValidator('param', v.object({ serviceId: v.string(), envVarKey: v.string() })),
    sValidator('json', v.partial(v.object({ content: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/secret-files/:envVarKey',
    sValidator('param', v.object({ serviceId: v.string(), envVarKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/events',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator(
      'query',
      v.object({
        type: v.optional(
          v.union([
            v.picklist([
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
          ]),
        ),
        startTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
          ),
        ),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/headers',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator(
      'query',
      v.object({
        path: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        value: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/headers',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator('json', v.array(HeaderInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/headers',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator('json', HeaderInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/headers/:headerId',
    sValidator('param', v.object({ serviceId: v.string(), headerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/routes',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator(
      'query',
      v.object({
        type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['redirect', 'rewrite'])),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        destination: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/routes',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator('json', v.array(RoutePutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/routes',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator('json', RoutePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/routes/:routeId',
    sValidator('param', v.object({ serviceId: v.string(), routeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/services/:serviceId/routes/:routeId',
    sValidator('param', v.object({ serviceId: v.string(), routeId: v.string() })),
    sValidator('json', RoutePatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/custom-domains',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
        name: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        domainType: v.optional(v.picklist(['apex', 'subdomain'])),
        verificationStatus: v.optional(v.picklist(['verified', 'unverified'])),
        createdBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/custom-domains',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator('json', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/custom-domains/:customDomainNameOrID',
    sValidator('param', v.object({ serviceId: v.string(), customDomainNameOrID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/custom-domains/:customDomainNameOrID',
    sValidator('param', v.object({ serviceId: v.string(), customDomainNameOrID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/custom-domains/:customDomainNameOrID/verify',
    sValidator('param', v.object({ serviceId: v.string(), customDomainNameOrID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/suspend',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/resume',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/restart',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/scale',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator(
      'json',
      v.object({
        numInstances: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/autoscaling',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator(
      'json',
      v.object({
        enabled: v.optional(v.boolean(), false),
        min: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The minimum number of instances for the service'),
        ),
        max: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The maximum number of instances for the service'),
        ),
        criteria: v.object({
          cpu: v.object({
            enabled: v.optional(v.boolean(), false),
            percentage: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Determines when your service will be scaled. If the average resource utilization is significantly above/below the target, we will increase/decrease the number of instances.\n',
              ),
            ),
          }),
          memory: v.lazy(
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
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/preview',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator('json', PreviewInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/jobs',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['pending', 'running', 'succeeded', 'failed', 'canceled'])),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        startedBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        startedAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        finishedBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        finishedAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/jobs',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator('json', v.object({ startCommand: v.string(), planId: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/jobs/:jobId',
    sValidator(
      'param',
      v.object({
        serviceId: v.string(),
        jobId: v.pipe(
          v.pipe(v.string(), v.regex(/^job-[0-9a-z]{20}$/)),
          v.metadata({ examples: ['job-cph1rs3idesc73a2b2mg'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/jobs/:jobId/cancel',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/instances',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/outbound-ips',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
