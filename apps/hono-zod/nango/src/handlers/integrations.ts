import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  IntegrationNangoManagedCredentialsInputSchema,
  IntegrationCredentialsInputSchema,
} from '../components'

export const integrationsHandler = new Hono()
  .get('/integrations', (c) => { throw new Error('Not implemented') })
  .post(
    '/integrations',
    sValidator(
      'json',
      z.object({
        unique_key: z
          .string()
          .meta({
            description:
              'A unique integration ID, which you will use in the other API calls to reference this integration.',
          }),
        provider: z.string().meta({ description: 'The provider unique name.' }),
        display_name: z
          .string()
          .meta({ description: 'The integration display name.' })
          .exactOptional(),
        forward_webhooks: z
          .boolean()
          .meta({
            description:
              'Whether to forward webhooks received for this integration. Defaults to true.',
          })
          .exactOptional(),
        credentials: z
          .xor([IntegrationCredentialsInputSchema, IntegrationNangoManagedCredentialsInputSchema])
          .meta({
            description:
              'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
          })
          .exactOptional(),
        integration_config: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
          })
          .exactOptional(),
        custom: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Rejected for providers that declare one; use `integration_config` instead.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations/quickstart',
    sValidator(
      'json',
      z.object({
        unique_key: z
          .string()
          .meta({
            description:
              'A unique integration ID, which you will use in the other API calls to reference this integration.',
          }),
        provider: z.string().meta({ description: 'The provider unique name.' }),
        display_name: z
          .string()
          .meta({ description: 'The integration display name.' })
          .exactOptional(),
        forward_webhooks: z
          .boolean()
          .meta({ description: 'Whether to forward webhooks for this integration.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey',
    sValidator('param', z.object({ uniqueKey: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['webhook', 'credentials'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:uniqueKey',
    sValidator('param', z.object({ uniqueKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/integrations/:uniqueKey',
    sValidator('param', z.object({ uniqueKey: z.string() })),
    sValidator(
      'json',
      z.object({
        unique_key: z
          .string()
          .meta({
            description:
              'A unique integration ID, which you will use in the other API calls to reference this integration.',
          })
          .exactOptional(),
        display_name: z
          .string()
          .meta({ description: 'The integration display name.' })
          .exactOptional(),
        forward_webhooks: z
          .boolean()
          .meta({ description: 'Whether to forward webhooks received for this integration.' })
          .exactOptional(),
        credentials: IntegrationCredentialsInputSchema.meta({
          description:
            'Developer app credentials for the integration. Only the fields you pass are updated; the ones you leave out keep their current value.\n',
        }).exactOptional(),
        integration_config: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
          })
          .exactOptional(),
        custom: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Merged with existing values. Rejected for providers that declare one; use `integration_config` instead.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey/functions',
    sValidator('param', z.object({ uniqueKey: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z.enum(['sync', 'on-event', 'tool']).exactOptional(),
        search: z.string().min(1).max(255).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey/functions/:name',
    sValidator('param', z.object({ uniqueKey: z.string(), name: z.string() })),
    sValidator('query', z.object({ type: z.enum(['sync', 'on-event', 'tool']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:uniqueKey/functions/:name',
    sValidator('param', z.object({ uniqueKey: z.string(), name: z.string() })),
    sValidator('query', z.object({ type: z.enum(['action', 'sync', 'tool', 'function']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey/functions/:name/code',
    sValidator('param', z.object({ uniqueKey: z.string(), name: z.string() })),
    sValidator('query', z.object({ type: z.enum(['sync', 'on-event', 'tool']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
