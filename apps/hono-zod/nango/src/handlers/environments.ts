import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const environmentsHandler = new Hono()
  .get(
    '/environments',
    sValidator(
      'query',
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9_-]+$/)
          .max(255)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/environments',
    sValidator(
      'json',
      z.strictObject({
        name: z
          .string()
          .regex(/^[a-z0-9_-]+$/)
          .max(255)
          .meta({
            description:
              'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved name `prod` is always treated as production.',
            examples: ['staging'],
          }),
        is_production: z
          .boolean()
          .meta({
            description:
              'Whether to mark the environment as production. Defaults to false, except for the reserved name `prod`.',
          })
          .exactOptional(),
        callback_url: z
          .url()
          .meta({ description: 'Custom OAuth callback URL for this environment.' })
          .exactOptional(),
        hmac_key: z
          .string()
          .max(1000)
          .meta({
            description:
              'Legacy public-key authorization HMAC key. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
            deprecated: true,
          })
          .exactOptional(),
        hmac_enabled: z
          .boolean()
          .meta({
            description:
              'Whether legacy public-key authorization HMAC verification is enabled. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
            deprecated: true,
          })
          .exactOptional(),
        slack_notifications: z
          .boolean()
          .meta({ description: 'Whether Slack notifications are enabled for this environment.' })
          .exactOptional(),
        otlp_endpoint: z
          .string()
          .meta({
            description:
              'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
          })
          .exactOptional(),
        otlp_headers: z
          .array(
            z.strictObject({
              name: z.string().min(1).max(256),
              value: z.string().min(1).max(4000),
            }),
          )
          .max(100)
          .meta({
            description:
              'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Maximum 100 headers.',
          })
          .exactOptional(),
        webhooks: z
          .strictObject({
            primary_url: z
              .string()
              .meta({
                description: 'First webhook destination. Use an empty string for no destination.',
              })
              .exactOptional(),
            secondary_url: z
              .string()
              .meta({
                description:
                  'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination.',
              })
              .exactOptional(),
            on_sync_completion_always: z
              .boolean()
              .default(true)
              .meta({
                description:
                  'Send sync completion webhooks even when no records were added, updated, or deleted.',
              })
              .exactOptional(),
            on_auth_creation: z
              .boolean()
              .default(true)
              .meta({ description: 'Send webhooks when connections are created.' })
              .exactOptional(),
            on_auth_refresh_error: z
              .boolean()
              .default(true)
              .meta({ description: 'Send webhooks when refreshing connection credentials fails.' })
              .exactOptional(),
            on_sync_error: z
              .boolean()
              .default(true)
              .meta({ description: 'Send webhooks when sync functions fail.' })
              .exactOptional(),
            on_async_action_completion: z
              .boolean()
              .default(true)
              .meta({
                description:
                  'Send webhooks when deprecated asynchronous action functions complete.',
              })
              .exactOptional(),
            on_connection_deletion: z
              .boolean()
              .default(true)
              .meta({ description: 'Send webhooks when connections are deleted.' })
              .exactOptional(),
            signing_key: z
              .uuid()
              .meta({
                description:
                  'Key used to sign webhooks sent from this environment. Must be a UUID. Defaults to a randomly generated UUID.',
                examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Initial webhook settings. Omitted URLs default to null; omitted subscription flags default to true.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environmentUuid',
    sValidator('param', z.object({ environmentUuid: z.uuid() })),
    sValidator('query', z.object({ with_secrets: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environmentUuid',
    sValidator('param', z.object({ environmentUuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/environments/:environmentUuid',
    sValidator('param', z.object({ environmentUuid: z.uuid() })),
    sValidator(
      'json',
      z.strictObject({
        name: z
          .string()
          .regex(/^[a-z0-9_-]+$/)
          .max(255)
          .meta({
            description:
              'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved prod environment cannot be renamed.',
            examples: ['staging'],
          })
          .exactOptional(),
        is_production: z
          .boolean()
          .meta({
            description:
              'Change the production flag. Requires account:environments:set_production in addition to account:environments:update. The reserved prod environment cannot have its production flag changed.',
          })
          .exactOptional(),
        callback_url: z
          .url()
          .meta({ description: 'Custom OAuth callback URL for this environment.' })
          .exactOptional(),
        slack_notifications: z
          .boolean()
          .meta({ description: 'Whether Slack notifications are enabled for this environment.' })
          .exactOptional(),
        otlp_endpoint: z
          .string()
          .meta({
            description:
              'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
          })
          .exactOptional(),
        otlp_headers: z
          .array(z.object({ name: z.string().min(1).max(256), value: z.string().min(1).max(4000) }))
          .max(100)
          .meta({
            description:
              'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Replaces the entire header set; pass an empty array to clear it. Omitted headers are preserved. Maximum 100 headers.',
          })
          .exactOptional(),
        webhooks: z
          .strictObject({
            primary_url: z
              .string()
              .nullable()
              .meta({
                description:
                  'First webhook destination. Use an empty string for no destination. Pass null to clear the URL.',
              })
              .exactOptional(),
            secondary_url: z
              .string()
              .nullable()
              .meta({
                description:
                  'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination. Pass null to clear the URL.',
              })
              .exactOptional(),
            on_sync_completion_always: z
              .boolean()
              .meta({
                description:
                  'Send sync completion webhooks even when no records were added, updated, or deleted.',
              })
              .exactOptional(),
            on_auth_creation: z
              .boolean()
              .meta({ description: 'Send webhooks when connections are created.' })
              .exactOptional(),
            on_auth_refresh_error: z
              .boolean()
              .meta({ description: 'Send webhooks when refreshing connection credentials fails.' })
              .exactOptional(),
            on_sync_error: z
              .boolean()
              .meta({ description: 'Send webhooks when sync functions fail.' })
              .exactOptional(),
            on_async_action_completion: z
              .boolean()
              .meta({ description: 'Send webhooks when asynchronous action functions complete.' })
              .exactOptional(),
            on_connection_deletion: z
              .boolean()
              .meta({ description: 'Send webhooks when connections are deleted.' })
              .exactOptional(),
          })
          .meta({
            description: 'Partial webhook settings. Omitted fields retain their existing values.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environmentUuid/api-keys',
    sValidator('param', z.object({ environmentUuid: z.uuid() })),
    sValidator('query', z.object({ display_name: z.string().min(1).max(255).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/environments/:environmentUuid/api-keys',
    sValidator('param', z.object({ environmentUuid: z.uuid() })),
    sValidator(
      'json',
      z.strictObject({
        display_name: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description: 'Display name for the key. Must be unique within the environment.',
            examples: ['provisioned-ci'],
          }),
        scopes: z
          .array(z.string())
          .min(1)
          .meta({
            description:
              'Environment scopes to grant the key, such as `environment:deploy` or `environment:*`. Defaults to `environment:*` (full access).',
            examples: [['environment:deploy']],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environmentUuid/api-keys/:keyUuid',
    sValidator('param', z.object({ environmentUuid: z.uuid(), keyUuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environmentUuid/api-keys/:keyUuid',
    sValidator('param', z.object({ environmentUuid: z.uuid(), keyUuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/environments/:environmentUuid/api-keys/:keyUuid',
    sValidator('param', z.object({ environmentUuid: z.uuid(), keyUuid: z.uuid() })),
    sValidator(
      'json',
      z
        .strictObject({
          display_name: z
            .string()
            .min(1)
            .max(255)
            .meta({
              description: 'New display name for the key. Must be unique within the environment.',
              examples: ['provisioned-ci'],
            })
            .exactOptional(),
          scopes: z
            .array(z.string())
            .min(1)
            .meta({
              description:
                "Environment scopes that replace the key's current scopes, such as `environment:deploy` or `environment:*`.",
              examples: [['environment:deploy']],
            })
            .exactOptional(),
        })
        .refine((val) => Object.keys(val).length >= 1),
    ),
    (c) => { throw new Error('Not implemented') },
  )
