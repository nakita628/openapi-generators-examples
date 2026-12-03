import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        unique_key: v.pipe(
          v.string(),
          v.description(
            'A unique integration ID, which you will use in the other API calls to reference this integration.',
          ),
        ),
        provider: v.pipe(v.string(), v.description('The provider unique name.')),
        display_name: v.optional(
          v.pipe(v.string(), v.description('The integration display name.')),
        ),
        forward_webhooks: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to forward webhooks received for this integration. Defaults to true.',
            ),
          ),
        ),
        credentials: v.optional(
          v.pipe(
            v.union([
              IntegrationCredentialsInputSchema,
              IntegrationNangoManagedCredentialsInputSchema,
            ]),
            v.description(
              'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
            ),
          ),
        ),
        integration_config: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
            ),
          ),
        ),
        custom: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Rejected for providers that declare one; use `integration_config` instead.\n',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations/quickstart',
    sValidator(
      'json',
      v.object({
        unique_key: v.pipe(
          v.string(),
          v.description(
            'A unique integration ID, which you will use in the other API calls to reference this integration.',
          ),
        ),
        provider: v.pipe(v.string(), v.description('The provider unique name.')),
        display_name: v.optional(
          v.pipe(v.string(), v.description('The integration display name.')),
        ),
        forward_webhooks: v.optional(
          v.pipe(v.boolean(), v.description('Whether to forward webhooks for this integration.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey',
    sValidator('param', v.object({ uniqueKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['webhook', 'credentials'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:uniqueKey',
    sValidator('param', v.object({ uniqueKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/integrations/:uniqueKey',
    sValidator('param', v.object({ uniqueKey: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          unique_key: v.pipe(
            v.string(),
            v.description(
              'A unique integration ID, which you will use in the other API calls to reference this integration.',
            ),
          ),
          display_name: v.pipe(v.string(), v.description('The integration display name.')),
          forward_webhooks: v.pipe(
            v.boolean(),
            v.description('Whether to forward webhooks received for this integration.'),
          ),
          credentials: v.pipe(
            IntegrationCredentialsInputSchema,
            v.description(
              'Developer app credentials for the integration. Only the fields you pass are updated; the ones you leave out keep their current value.\n',
            ),
          ),
          integration_config: v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
            ),
          ),
          custom: v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Merged with existing values. Rejected for providers that declare one; use `integration_config` instead.\n',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey/functions',
    sValidator('param', v.object({ uniqueKey: v.string() })),
    sValidator(
      'query',
      v.object({
        type: v.optional(v.picklist(['sync', 'on-event', 'tool'])),
        search: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey/functions/:name',
    sValidator('param', v.object({ uniqueKey: v.string(), name: v.string() })),
    sValidator('query', v.partial(v.object({ type: v.picklist(['sync', 'on-event', 'tool']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:uniqueKey/functions/:name',
    sValidator('param', v.object({ uniqueKey: v.string(), name: v.string() })),
    sValidator('query', v.object({ type: v.picklist(['action', 'sync', 'tool', 'function']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey/functions/:name/code',
    sValidator('param', v.object({ uniqueKey: v.string(), name: v.string() })),
    sValidator('query', v.partial(v.object({ type: v.picklist(['sync', 'on-event', 'tool']) }))),
    (c) => { throw new Error('Not implemented') },
  )
