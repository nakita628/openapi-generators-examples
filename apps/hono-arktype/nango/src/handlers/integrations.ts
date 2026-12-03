import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        unique_key: type('string').describe(
          'A unique integration ID, which you will use in the other API calls to reference this integration.',
        ),
        provider: type('string').describe('The provider unique name.'),
        'display_name?': type('string').describe('The integration display name.'),
        'forward_webhooks?': type('boolean').describe(
          'Whether to forward webhooks received for this integration. Defaults to true.',
        ),
        'credentials?': type(IntegrationCredentialsInputSchema)
          .or(IntegrationNangoManagedCredentialsInputSchema)
          .describe(
            'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
          ),
        'integration_config?': type({ '[string]': 'string' }).describe(
          'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
        ),
        'custom?': type({ '[string]': 'string' }).describe(
          'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Rejected for providers that declare one; use `integration_config` instead.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations/quickstart',
    sValidator(
      'json',
      type({
        unique_key: type('string').describe(
          'A unique integration ID, which you will use in the other API calls to reference this integration.',
        ),
        provider: type('string').describe('The provider unique name.'),
        'display_name?': type('string').describe('The integration display name.'),
        'forward_webhooks?': type('boolean').describe(
          'Whether to forward webhooks for this integration.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey',
    sValidator('param', type({ uniqueKey: 'string' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'webhook' | 'credentials'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/integrations/:uniqueKey', sValidator('param', type({ uniqueKey: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/integrations/:uniqueKey',
    sValidator('param', type({ uniqueKey: 'string' })),
    sValidator(
      'json',
      type({
        'unique_key?': type('string').describe(
          'A unique integration ID, which you will use in the other API calls to reference this integration.',
        ),
        'display_name?': type('string').describe('The integration display name.'),
        'forward_webhooks?': type('boolean').describe(
          'Whether to forward webhooks received for this integration.',
        ),
        'credentials?': IntegrationCredentialsInputSchema.describe(
          'Developer app credentials for the integration. Only the fields you pass are updated; the ones you leave out keep their current value.\n',
        ),
        'integration_config?': type({ '[string]': 'string' }).describe(
          'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
        ),
        'custom?': type({ '[string]': 'string' }).describe(
          'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Merged with existing values. Rejected for providers that declare one; use `integration_config` instead.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey/functions',
    sValidator('param', type({ uniqueKey: 'string' })),
    sValidator(
      'query',
      type({
        'type?': "'sync' | 'on-event' | 'tool'",
        'search?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey/functions/:name',
    sValidator('param', type({ uniqueKey: 'string', name: 'string' })),
    sValidator('query', type({ 'type?': "'sync' | 'on-event' | 'tool'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:uniqueKey/functions/:name',
    sValidator('param', type({ uniqueKey: 'string', name: 'string' })),
    sValidator('query', type({ type: "'action' | 'sync' | 'tool' | 'function'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey/functions/:name/code',
    sValidator('param', type({ uniqueKey: 'string', name: 'string' })),
    sValidator('query', type({ 'type?': "'sync' | 'on-event' | 'tool'" })),
    (c) => { throw new Error('Not implemented') },
  )
