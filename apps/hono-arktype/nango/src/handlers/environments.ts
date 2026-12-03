import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const environmentsHandler = new Hono()
  .get(
    '/environments',
    sValidator(
      'query',
      type({
        'name?': type('string')
          .and(/^[a-z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/environments',
    sValidator(
      'json',
      type({
        name: type('string')
          .and(/^[a-z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved name `prod` is always treated as production.',
          ),
        'is_production?': type('boolean').describe(
          'Whether to mark the environment as production. Defaults to false, except for the reserved name `prod`.',
        ),
        'callback_url?': type('string.url').describe(
          'Custom OAuth callback URL for this environment.',
        ),
        'hmac_key?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'Legacy public-key authorization HMAC key. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
          ),
        'hmac_enabled?': type('boolean').describe(
          'Whether legacy public-key authorization HMAC verification is enabled. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
        ),
        'slack_notifications?': type('boolean').describe(
          'Whether Slack notifications are enabled for this environment.',
        ),
        'otlp_endpoint?': type('string').describe(
          'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
        ),
        'otlp_headers?': type(
          type(
            type({
              name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
              value: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
                ),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('unknown[] <= 100'))
          .describe(
            'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Maximum 100 headers.',
          ),
        'webhooks?': type({
          'primary_url?': type('string').describe(
            'First webhook destination. Use an empty string for no destination.',
          ),
          'secondary_url?': type('string').describe(
            'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination.',
          ),
          'on_sync_completion_always?': type('boolean').describe(
            'Send sync completion webhooks even when no records were added, updated, or deleted.',
          ),
          'on_auth_creation?': type('boolean').describe(
            'Send webhooks when connections are created.',
          ),
          'on_auth_refresh_error?': type('boolean').describe(
            'Send webhooks when refreshing connection credentials fails.',
          ),
          'on_sync_error?': type('boolean').describe('Send webhooks when sync functions fail.'),
          'on_async_action_completion?': type('boolean').describe(
            'Send webhooks when deprecated asynchronous action functions complete.',
          ),
          'on_connection_deletion?': type('boolean').describe(
            'Send webhooks when connections are deleted.',
          ),
          'signing_key?': type('string.uuid').describe(
            'Key used to sign webhooks sent from this environment. Must be a UUID. Defaults to a randomly generated UUID.',
          ),
          '+': 'reject',
        }).describe(
          'Initial webhook settings. Omitted URLs default to null; omitted subscription flags default to true.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environmentUuid',
    sValidator('param', type({ environmentUuid: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'with_secrets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environmentUuid',
    sValidator('param', type({ environmentUuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/environments/:environmentUuid',
    sValidator('param', type({ environmentUuid: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'name?': type('string')
          .and(/^[a-z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved prod environment cannot be renamed.',
          ),
        'is_production?': type('boolean').describe(
          'Change the production flag. Requires account:environments:set_production in addition to account:environments:update. The reserved prod environment cannot have its production flag changed.',
        ),
        'callback_url?': type('string.url').describe(
          'Custom OAuth callback URL for this environment.',
        ),
        'slack_notifications?': type('boolean').describe(
          'Whether Slack notifications are enabled for this environment.',
        ),
        'otlp_endpoint?': type('string').describe(
          'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
        ),
        'otlp_headers?': type(
          type(
            type({
              name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
              value: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
                ),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 100'))
          .describe(
            'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Replaces the entire header set; pass an empty array to clear it. Omitted headers are preserved. Maximum 100 headers.',
          ),
        'webhooks?': type({
          'primary_url?': type('string | null').describe(
            'First webhook destination. Use an empty string for no destination. Pass null to clear the URL.',
          ),
          'secondary_url?': type('string | null').describe(
            'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination. Pass null to clear the URL.',
          ),
          'on_sync_completion_always?': type('boolean').describe(
            'Send sync completion webhooks even when no records were added, updated, or deleted.',
          ),
          'on_auth_creation?': type('boolean').describe(
            'Send webhooks when connections are created.',
          ),
          'on_auth_refresh_error?': type('boolean').describe(
            'Send webhooks when refreshing connection credentials fails.',
          ),
          'on_sync_error?': type('boolean').describe('Send webhooks when sync functions fail.'),
          'on_async_action_completion?': type('boolean').describe(
            'Send webhooks when asynchronous action functions complete.',
          ),
          'on_connection_deletion?': type('boolean').describe(
            'Send webhooks when connections are deleted.',
          ),
          '+': 'reject',
        }).describe('Partial webhook settings. Omitted fields retain their existing values.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environmentUuid/api-keys',
    sValidator('param', type({ environmentUuid: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'display_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/environments/:environmentUuid/api-keys',
    sValidator('param', type({ environmentUuid: 'string.uuid' })),
    sValidator(
      'json',
      type({
        display_name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Display name for the key. Must be unique within the environment.'),
        'scopes?': type('string[]')
          .and(type('unknown[] >= 1'))
          .describe(
            'Environment scopes to grant the key, such as `environment:deploy` or `environment:*`. Defaults to `environment:*` (full access).',
          ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environmentUuid/api-keys/:keyUuid',
    sValidator('param', type({ environmentUuid: 'string.uuid', keyUuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environmentUuid/api-keys/:keyUuid',
    sValidator('param', type({ environmentUuid: 'string.uuid', keyUuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/environments/:environmentUuid/api-keys/:keyUuid',
    sValidator('param', type({ environmentUuid: 'string.uuid', keyUuid: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'display_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('New display name for the key. Must be unique within the environment.'),
        'scopes?': type('string[]')
          .and(type('unknown[] >= 1'))
          .describe(
            "Environment scopes that replace the key's current scopes, such as `environment:deploy` or `environment:*`.",
          ),
        '+': 'reject',
      }).narrow((data) => Object.keys(data).length >= 1),
    ),
    (c) => { throw new Error('Not implemented') },
  )
