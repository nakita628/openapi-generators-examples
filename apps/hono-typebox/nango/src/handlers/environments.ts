import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const environmentsHandler = new Hono()
  .get(
    '/environments',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String({ pattern: '^[a-z0-9_-]+$', maxLength: 255 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/environments',
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({
            pattern: '^[a-z0-9_-]+$',
            maxLength: 255,
            description:
              'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved name `prod` is always treated as production.',
            examples: ['staging'],
          }),
          is_production: Type.Optional(
            Type.Boolean({
              description:
                'Whether to mark the environment as production. Defaults to false, except for the reserved name `prod`.',
            }),
          ),
          callback_url: Type.Optional(
            Type.String({
              format: 'uri',
              description: 'Custom OAuth callback URL for this environment.',
            }),
          ),
          hmac_key: Type.Optional(
            Type.String({
              maxLength: 1000,
              description:
                'Legacy public-key authorization HMAC key. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
              deprecated: true,
            }),
          ),
          hmac_enabled: Type.Optional(
            Type.Boolean({
              description:
                'Whether legacy public-key authorization HMAC verification is enabled. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
              deprecated: true,
            }),
          ),
          slack_notifications: Type.Optional(
            Type.Boolean({
              description: 'Whether Slack notifications are enabled for this environment.',
            }),
          ),
          otlp_endpoint: Type.Optional(
            Type.String({
              description:
                'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
            }),
          ),
          otlp_headers: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  name: Type.String({ minLength: 1, maxLength: 256 }),
                  value: Type.String({ minLength: 1, maxLength: 4000 }),
                },
                { additionalProperties: false },
              ),
              {
                maxItems: 100,
                description:
                  'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Maximum 100 headers.',
              },
            ),
          ),
          webhooks: Type.Optional(
            Type.Object(
              {
                primary_url: Type.Optional(
                  Type.String({
                    description:
                      'First webhook destination. Use an empty string for no destination.',
                  }),
                ),
                secondary_url: Type.Optional(
                  Type.String({
                    description:
                      'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination.',
                  }),
                ),
                on_sync_completion_always: Type.Optional(
                  Type.Boolean({
                    description:
                      'Send sync completion webhooks even when no records were added, updated, or deleted.',
                    default: true,
                  }),
                ),
                on_auth_creation: Type.Optional(
                  Type.Boolean({
                    description: 'Send webhooks when connections are created.',
                    default: true,
                  }),
                ),
                on_auth_refresh_error: Type.Optional(
                  Type.Boolean({
                    description: 'Send webhooks when refreshing connection credentials fails.',
                    default: true,
                  }),
                ),
                on_sync_error: Type.Optional(
                  Type.Boolean({
                    description: 'Send webhooks when sync functions fail.',
                    default: true,
                  }),
                ),
                on_async_action_completion: Type.Optional(
                  Type.Boolean({
                    description:
                      'Send webhooks when deprecated asynchronous action functions complete.',
                    default: true,
                  }),
                ),
                on_connection_deletion: Type.Optional(
                  Type.Boolean({
                    description: 'Send webhooks when connections are deleted.',
                    default: true,
                  }),
                ),
                signing_key: Type.Optional(
                  Type.String({
                    format: 'uuid',
                    description:
                      'Key used to sign webhooks sent from this environment. Must be a UUID. Defaults to a randomly generated UUID.',
                    examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
                  }),
                ),
              },
              {
                additionalProperties: false,
                description:
                  'Initial webhook settings. Omitted URLs default to null; omitted subscription flags default to true.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environmentUuid',
    tbValidator('param', Type.Object({ environmentUuid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        with_secrets: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environmentUuid',
    tbValidator('param', Type.Object({ environmentUuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/environments/:environmentUuid',
    tbValidator('param', Type.Object({ environmentUuid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.String({
              pattern: '^[a-z0-9_-]+$',
              maxLength: 255,
              description:
                'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved prod environment cannot be renamed.',
              examples: ['staging'],
            }),
          ),
          is_production: Type.Optional(
            Type.Boolean({
              description:
                'Change the production flag. Requires account:environments:set_production in addition to account:environments:update. The reserved prod environment cannot have its production flag changed.',
            }),
          ),
          callback_url: Type.Optional(
            Type.String({
              format: 'uri',
              description: 'Custom OAuth callback URL for this environment.',
            }),
          ),
          slack_notifications: Type.Optional(
            Type.Boolean({
              description: 'Whether Slack notifications are enabled for this environment.',
            }),
          ),
          otlp_endpoint: Type.Optional(
            Type.String({
              description:
                'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
            }),
          ),
          otlp_headers: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.String({ minLength: 1, maxLength: 256 }),
                value: Type.String({ minLength: 1, maxLength: 4000 }),
              }),
              {
                maxItems: 100,
                description:
                  'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Replaces the entire header set; pass an empty array to clear it. Omitted headers are preserved. Maximum 100 headers.',
              },
            ),
          ),
          webhooks: Type.Optional(
            Type.Object(
              {
                primary_url: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'First webhook destination. Use an empty string for no destination. Pass null to clear the URL.',
                    }),
                    Type.Null(),
                  ]),
                ),
                secondary_url: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination. Pass null to clear the URL.',
                    }),
                    Type.Null(),
                  ]),
                ),
                on_sync_completion_always: Type.Optional(
                  Type.Boolean({
                    description:
                      'Send sync completion webhooks even when no records were added, updated, or deleted.',
                  }),
                ),
                on_auth_creation: Type.Optional(
                  Type.Boolean({ description: 'Send webhooks when connections are created.' }),
                ),
                on_auth_refresh_error: Type.Optional(
                  Type.Boolean({
                    description: 'Send webhooks when refreshing connection credentials fails.',
                  }),
                ),
                on_sync_error: Type.Optional(
                  Type.Boolean({ description: 'Send webhooks when sync functions fail.' }),
                ),
                on_async_action_completion: Type.Optional(
                  Type.Boolean({
                    description: 'Send webhooks when asynchronous action functions complete.',
                  }),
                ),
                on_connection_deletion: Type.Optional(
                  Type.Boolean({ description: 'Send webhooks when connections are deleted.' }),
                ),
              },
              {
                additionalProperties: false,
                description:
                  'Partial webhook settings. Omitted fields retain their existing values.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environmentUuid/api-keys',
    tbValidator('param', Type.Object({ environmentUuid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({ display_name: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/environments/:environmentUuid/api-keys',
    tbValidator('param', Type.Object({ environmentUuid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object(
        {
          display_name: Type.String({
            minLength: 1,
            maxLength: 255,
            description: 'Display name for the key. Must be unique within the environment.',
            examples: ['provisioned-ci'],
          }),
          scopes: Type.Optional(
            Type.Array(Type.String(), {
              minItems: 1,
              description:
                'Environment scopes to grant the key, such as `environment:deploy` or `environment:*`. Defaults to `environment:*` (full access).',
              examples: [['environment:deploy']],
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environmentUuid/api-keys/:keyUuid',
    tbValidator(
      'param',
      Type.Object({
        environmentUuid: Type.String({ format: 'uuid' }),
        keyUuid: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environmentUuid/api-keys/:keyUuid',
    tbValidator(
      'param',
      Type.Object({
        environmentUuid: Type.String({ format: 'uuid' }),
        keyUuid: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/environments/:environmentUuid/api-keys/:keyUuid',
    tbValidator(
      'param',
      Type.Object({
        environmentUuid: Type.String({ format: 'uuid' }),
        keyUuid: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          display_name: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 255,
              description: 'New display name for the key. Must be unique within the environment.',
              examples: ['provisioned-ci'],
            }),
          ),
          scopes: Type.Optional(
            Type.Array(Type.String(), {
              minItems: 1,
              description:
                "Environment scopes that replace the key's current scopes, such as `environment:deploy` or `environment:*`.",
              examples: [['environment:deploy']],
            }),
          ),
        },
        { additionalProperties: false, minProperties: 1 },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
