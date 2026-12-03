import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const environmentsRouter = t.router({
  getEnvironments: t.procedure
    .input(
      type({
        'name?': type('string')
          .and(/^[a-z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(
      type({
        data: type(
          type({
            id: type('number.integer').describe('Numeric environment ID.'),
            uuid: type('string.uuid').describe(
              'Environment UUID. Use this in account-level API calls for this environment.',
            ),
            name: type('string').describe('The environment name.'),
            is_production: type('boolean').describe('Whether the environment is production.'),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnvironments: t.procedure
    .input(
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
    )
    .output(
      type({
        data: type({
          id: 'number.integer',
          uuid: 'string.uuid',
          name: 'string',
          is_production: 'boolean',
          callback_url: 'string.url',
          slack_notifications: 'boolean',
          otlp_endpoint: 'string | null',
          otlp_headers: type(type({ name: 'string', value: 'string' })).array(),
          webhooks: type({
            primary_url: 'string | null',
            secondary_url: 'string | null',
            on_sync_completion_always: 'boolean',
            on_auth_creation: 'boolean',
            on_auth_refresh_error: 'boolean',
            on_sync_error: 'boolean',
            on_async_action_completion: 'boolean',
            on_connection_deletion: 'boolean',
            signing_key: 'string.uuid',
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvironmentsEnvironmentUuid: t.procedure
    .input(type({ environmentUuid: 'string.uuid', 'with_secrets?': 'boolean' }))
    .output(
      type({
        data: type({
          id: 'number.integer',
          uuid: 'string.uuid',
          name: 'string',
          is_production: 'boolean',
          callback_url: 'string.url',
          slack_notifications: 'boolean',
          otlp_endpoint: 'string | null',
          'otlp_headers?': type(type({ name: 'string', value: 'string' }))
            .array()
            .describe('Only included when with_secrets=true.'),
          webhooks: type({
            primary_url: 'string | null',
            secondary_url: 'string | null',
            on_sync_completion_always: 'boolean',
            on_auth_creation: 'boolean',
            on_auth_refresh_error: 'boolean',
            on_sync_error: 'boolean',
            on_async_action_completion: 'boolean',
            on_connection_deletion: 'boolean',
            'signing_key?': type('string').describe(
              'Current webhook signing key. Only included when with_secrets=true.',
            ),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvironmentsEnvironmentUuid: t.procedure
    .input(type({ environmentUuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEnvironmentsEnvironmentUuid: t.procedure
    .input(
      type({
        environmentUuid: 'string.uuid',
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
      }),
    )
    .output(type({ success: 'true' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvironmentsEnvironmentUuidApiKeys: t.procedure
    .input(
      type({
        environmentUuid: 'string.uuid',
        'display_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(
      type({
        data: type(
          type({
            id: type('number.integer').describe('Numeric API-key ID.'),
            uuid: type('string.uuid').describe('API-key UUID.'),
            display_name: 'string',
            scopes: 'string[]',
            last_used_at: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            created_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnvironmentsEnvironmentUuidApiKeys: t.procedure
    .input(
      type({
        environmentUuid: 'string.uuid',
        display_name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Display name for the key. Must be unique within the environment.'),
        'scopes?': type('string[]')
          .and(type('unknown[] >= 1'))
          .describe(
            'Environment scopes to grant the key, such as `environment:deploy` or `environment:*`. Defaults to `environment:*` (full access).',
          ),
      }),
    )
    .output(
      type({
        data: type({
          id: type('number.integer').describe('Numeric key ID.'),
          uuid: type('string.uuid').describe('API key UUID. Use this to delete the key later.'),
          display_name: 'string',
          scopes: type('string[]').describe(
            'Scopes granted to the key. `environment:*` when no scopes were specified.',
          ),
          secret: type('string').describe(
            'The API key secret. Store it now; it is not returned again.',
          ),
          created_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvironmentsEnvironmentUuidApiKeysKeyUuid: t.procedure
    .input(type({ environmentUuid: 'string.uuid', keyUuid: 'string.uuid' }))
    .output(
      type({
        data: type({
          id: 'number.integer',
          uuid: 'string.uuid',
          display_name: 'string',
          scopes: 'string[]',
          secret: type('string').describe('The Environment API-key secret.'),
          last_used_at: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          created_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnvironmentsEnvironmentUuidApiKeysKeyUuid: t.procedure
    .input(type({ environmentUuid: 'string.uuid', keyUuid: 'string.uuid' }))
    .output(type({ success: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEnvironmentsEnvironmentUuidApiKeysKeyUuid: t.procedure
    .input(
      type({
        environmentUuid: 'string.uuid',
        keyUuid: 'string.uuid',
        'display_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('New display name for the key. Must be unique within the environment.'),
        'scopes?': type('string[]')
          .and(type('unknown[] >= 1'))
          .describe(
            "Environment scopes that replace the key's current scopes, such as `environment:deploy` or `environment:*`.",
          ),
      }),
    )
    .output(
      type({
        data: type({
          id: 'number.integer',
          uuid: 'string.uuid',
          display_name: 'string',
          scopes: 'string[]',
          last_used_at: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          created_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
