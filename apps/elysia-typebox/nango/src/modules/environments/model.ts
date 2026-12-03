import { t, type UnwrapSchema } from 'elysia'

export const EnvironmentsModel = {
  getEnvironmentsQuery: t.Object({
    name: t.Optional(t.String({ pattern: '^[a-z0-9_-]+$', maxLength: 255 })),
  }),
  getEnvironmentsResponse200: t.Object({
    data: t.Array(
      t.Object({
        id: t.Integer({
          maximum: 9007199254740991,
          example: 123,
          description: 'Numeric environment ID.',
        }),
        uuid: t.String({
          format: 'uuid',
          example: '123e4567-e89b-12d3-a456-426614174000',
          description:
            'Environment UUID. Use this in account-level API calls for this environment.',
        }),
        name: t.String({ example: 'staging', description: 'The environment name.' }),
        is_production: t.Boolean({ description: 'Whether the environment is production.' }),
      }),
    ),
  }),
  postEnvironmentsBody: t.Object(
    {
      name: t.String({
        pattern: '^[a-z0-9_-]+$',
        maxLength: 255,
        example: 'staging',
        description:
          'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved name `prod` is always treated as production.',
      }),
      is_production: t.Optional(
        t.Boolean({
          description:
            'Whether to mark the environment as production. Defaults to false, except for the reserved name `prod`.',
        }),
      ),
      callback_url: t.Optional(
        t.String({ format: 'uri', description: 'Custom OAuth callback URL for this environment.' }),
      ),
      hmac_key: t.Optional(
        t.String({
          maxLength: 1000,
          description:
            'Legacy public-key authorization HMAC key. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
          deprecated: true,
        }),
      ),
      hmac_enabled: t.Optional(
        t.Boolean({
          description:
            'Whether legacy public-key authorization HMAC verification is enabled. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
          deprecated: true,
        }),
      ),
      slack_notifications: t.Optional(
        t.Boolean({ description: 'Whether Slack notifications are enabled for this environment.' }),
      ),
      otlp_endpoint: t.Optional(
        t.String({
          description:
            'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
        }),
      ),
      otlp_headers: t.Optional(
        t.Array(
          t.Object(
            {
              name: t.String({ minLength: 1, maxLength: 256 }),
              value: t.String({ minLength: 1, maxLength: 4000 }),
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
      webhooks: t.Optional(
        t.Object(
          {
            primary_url: t.Optional(
              t.String({
                description: 'First webhook destination. Use an empty string for no destination.',
              }),
            ),
            secondary_url: t.Optional(
              t.String({
                description:
                  'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination.',
              }),
            ),
            on_sync_completion_always: t.Optional(
              t.Boolean({
                description:
                  'Send sync completion webhooks even when no records were added, updated, or deleted.',
                default: true,
              }),
            ),
            on_auth_creation: t.Optional(
              t.Boolean({
                description: 'Send webhooks when connections are created.',
                default: true,
              }),
            ),
            on_auth_refresh_error: t.Optional(
              t.Boolean({
                description: 'Send webhooks when refreshing connection credentials fails.',
                default: true,
              }),
            ),
            on_sync_error: t.Optional(
              t.Boolean({ description: 'Send webhooks when sync functions fail.', default: true }),
            ),
            on_async_action_completion: t.Optional(
              t.Boolean({
                description:
                  'Send webhooks when deprecated asynchronous action functions complete.',
                default: true,
              }),
            ),
            on_connection_deletion: t.Optional(
              t.Boolean({
                description: 'Send webhooks when connections are deleted.',
                default: true,
              }),
            ),
            signing_key: t.Optional(
              t.String({
                format: 'uuid',
                example: '5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f',
                description:
                  'Key used to sign webhooks sent from this environment. Must be a UUID. Defaults to a randomly generated UUID.',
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
  postEnvironmentsResponse200: t.Object({
    data: t.Object({
      id: t.Integer({ maximum: 9007199254740991, example: 123 }),
      uuid: t.String({ format: 'uuid', example: '123e4567-e89b-12d3-a456-426614174000' }),
      name: t.String({ example: 'staging' }),
      is_production: t.Boolean(),
      callback_url: t.String({ format: 'uri' }),
      slack_notifications: t.Boolean(),
      otlp_endpoint: t.Union([t.String(), t.Null()]),
      otlp_headers: t.Array(t.Object({ name: t.String(), value: t.String() })),
      webhooks: t.Object({
        primary_url: t.Union([t.String(), t.Null()]),
        secondary_url: t.Union([t.String(), t.Null()]),
        on_sync_completion_always: t.Boolean({ default: true }),
        on_auth_creation: t.Boolean({ default: true }),
        on_auth_refresh_error: t.Boolean({ default: true }),
        on_sync_error: t.Boolean({ default: true }),
        on_async_action_completion: t.Boolean({ default: true }),
        on_connection_deletion: t.Boolean({ default: true }),
        signing_key: t.String({ format: 'uuid', example: '5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f' }),
      }),
    }),
  }),
  getEnvironmentsByEnvironmentUuidParams: t.Object({
    environmentUuid: t.String({ format: 'uuid' }),
  }),
  getEnvironmentsByEnvironmentUuidQuery: t.Object({
    with_secrets: t.Optional(t.Boolean({ default: false })),
  }),
  getEnvironmentsByEnvironmentUuidResponse200: t.Object({
    data: t.Object({
      id: t.Integer({ maximum: 9007199254740991, example: 123 }),
      uuid: t.String({ format: 'uuid', example: '123e4567-e89b-12d3-a456-426614174000' }),
      name: t.String({ example: 'staging' }),
      is_production: t.Boolean(),
      callback_url: t.String({ format: 'uri' }),
      slack_notifications: t.Boolean(),
      otlp_endpoint: t.Union([t.String(), t.Null()]),
      otlp_headers: t.Optional(
        t.Array(t.Object({ name: t.String(), value: t.String() }), {
          description: 'Only included when with_secrets=true.',
        }),
      ),
      webhooks: t.Object({
        primary_url: t.Union([t.String(), t.Null()]),
        secondary_url: t.Union([t.String(), t.Null()]),
        on_sync_completion_always: t.Boolean(),
        on_auth_creation: t.Boolean(),
        on_auth_refresh_error: t.Boolean(),
        on_sync_error: t.Boolean(),
        on_async_action_completion: t.Boolean(),
        on_connection_deletion: t.Boolean(),
        signing_key: t.Optional(
          t.String({
            example: '5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f',
            description: 'Current webhook signing key. Only included when with_secrets=true.',
          }),
        ),
      }),
    }),
  }),
  deleteEnvironmentsByEnvironmentUuidParams: t.Object({
    environmentUuid: t.String({ format: 'uuid' }),
  }),
  updateEnvironmentParams: t.Object({ environmentUuid: t.String({ format: 'uuid' }) }),
  updateEnvironmentBody: t.Object(
    {
      name: t.Optional(
        t.String({
          pattern: '^[a-z0-9_-]+$',
          maxLength: 255,
          example: 'staging',
          description:
            'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved prod environment cannot be renamed.',
        }),
      ),
      is_production: t.Optional(
        t.Boolean({
          description:
            'Change the production flag. Requires account:environments:set_production in addition to account:environments:update. The reserved prod environment cannot have its production flag changed.',
        }),
      ),
      callback_url: t.Optional(
        t.String({ format: 'uri', description: 'Custom OAuth callback URL for this environment.' }),
      ),
      slack_notifications: t.Optional(
        t.Boolean({ description: 'Whether Slack notifications are enabled for this environment.' }),
      ),
      otlp_endpoint: t.Optional(
        t.String({
          description:
            'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
        }),
      ),
      otlp_headers: t.Optional(
        t.Array(
          t.Object({
            name: t.String({ minLength: 1, maxLength: 256 }),
            value: t.String({ minLength: 1, maxLength: 4000 }),
          }),
          {
            maxItems: 100,
            description:
              'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Replaces the entire header set; pass an empty array to clear it. Omitted headers are preserved. Maximum 100 headers.',
          },
        ),
      ),
      webhooks: t.Optional(
        t.Object(
          {
            primary_url: t.Optional(
              t.Union([
                t.String({
                  description:
                    'First webhook destination. Use an empty string for no destination. Pass null to clear the URL.',
                }),
                t.Null(),
              ]),
            ),
            secondary_url: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination. Pass null to clear the URL.',
                }),
                t.Null(),
              ]),
            ),
            on_sync_completion_always: t.Optional(
              t.Boolean({
                description:
                  'Send sync completion webhooks even when no records were added, updated, or deleted.',
              }),
            ),
            on_auth_creation: t.Optional(
              t.Boolean({ description: 'Send webhooks when connections are created.' }),
            ),
            on_auth_refresh_error: t.Optional(
              t.Boolean({
                description: 'Send webhooks when refreshing connection credentials fails.',
              }),
            ),
            on_sync_error: t.Optional(
              t.Boolean({ description: 'Send webhooks when sync functions fail.' }),
            ),
            on_async_action_completion: t.Optional(
              t.Boolean({
                description: 'Send webhooks when asynchronous action functions complete.',
              }),
            ),
            on_connection_deletion: t.Optional(
              t.Boolean({ description: 'Send webhooks when connections are deleted.' }),
            ),
          },
          {
            additionalProperties: false,
            description: 'Partial webhook settings. Omitted fields retain their existing values.',
          },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  updateEnvironmentResponse200: t.Object({ success: t.Literal(true, { example: true }) }),
  getEnvironmentsByEnvironmentUuidApiKeysParams: t.Object({
    environmentUuid: t.String({ format: 'uuid' }),
  }),
  getEnvironmentsByEnvironmentUuidApiKeysQuery: t.Object({
    display_name: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
  }),
  getEnvironmentsByEnvironmentUuidApiKeysResponse200: t.Object({
    data: t.Array(
      t.Object({
        id: t.Integer({
          maximum: 9007199254740991,
          example: 456,
          description: 'Numeric API-key ID.',
        }),
        uuid: t.String({
          format: 'uuid',
          example: '123e4567-e89b-12d3-a456-426614174001',
          description: 'API-key UUID.',
        }),
        display_name: t.String({ example: 'provisioned-ci' }),
        scopes: t.Array(t.String()),
        last_used_at: t.Union([t.Date(), t.Null()]),
        created_at: t.Date(),
      }),
    ),
  }),
  postEnvironmentsByEnvironmentUuidApiKeysParams: t.Object({
    environmentUuid: t.String({ format: 'uuid' }),
  }),
  postEnvironmentsByEnvironmentUuidApiKeysBody: t.Object(
    {
      display_name: t.String({
        minLength: 1,
        maxLength: 255,
        example: 'provisioned-ci',
        description: 'Display name for the key. Must be unique within the environment.',
      }),
      scopes: t.Optional(
        t.Array(t.String(), {
          minItems: 1,
          example: ['environment:deploy'],
          description:
            'Environment scopes to grant the key, such as `environment:deploy` or `environment:*`. Defaults to `environment:*` (full access).',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  postEnvironmentsByEnvironmentUuidApiKeysResponse200: t.Object({
    data: t.Object({
      id: t.Integer({ maximum: 9007199254740991, example: 456, description: 'Numeric key ID.' }),
      uuid: t.String({
        format: 'uuid',
        example: '123e4567-e89b-12d3-a456-426614174001',
        description: 'API key UUID. Use this to delete the key later.',
      }),
      display_name: t.String({ example: 'provisioned-ci' }),
      scopes: t.Array(t.String(), {
        example: ['environment:deploy'],
        description: 'Scopes granted to the key. `environment:*` when no scopes were specified.',
      }),
      secret: t.String({
        description: 'The API key secret. Store it now; it is not returned again.',
      }),
      created_at: t.Date(),
    }),
  }),
  getEnvironmentsByEnvironmentUuidApiKeysByKeyUuidParams: t.Object({
    environmentUuid: t.String({ format: 'uuid' }),
    keyUuid: t.String({ format: 'uuid' }),
  }),
  getEnvironmentsByEnvironmentUuidApiKeysByKeyUuidResponse200: t.Object({
    data: t.Object({
      id: t.Integer({ maximum: 9007199254740991, example: 456 }),
      uuid: t.String({ format: 'uuid', example: '123e4567-e89b-12d3-a456-426614174001' }),
      display_name: t.String({ example: 'provisioned-ci' }),
      scopes: t.Array(t.String()),
      secret: t.String({ description: 'The Environment API-key secret.' }),
      last_used_at: t.Union([t.Date(), t.Null()]),
      created_at: t.Date(),
    }),
  }),
  deleteEnvironmentsByEnvironmentUuidApiKeysByKeyUuidParams: t.Object({
    environmentUuid: t.String({ format: 'uuid' }),
    keyUuid: t.String({ format: 'uuid' }),
  }),
  deleteEnvironmentsByEnvironmentUuidApiKeysByKeyUuidResponse200: t.Object({
    success: t.Boolean({ example: true }),
  }),
  patchEnvironmentsByEnvironmentUuidApiKeysByKeyUuidParams: t.Object({
    environmentUuid: t.String({ format: 'uuid' }),
    keyUuid: t.String({ format: 'uuid' }),
  }),
  patchEnvironmentsByEnvironmentUuidApiKeysByKeyUuidBody: t.Object(
    {
      display_name: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 255,
          example: 'provisioned-ci',
          description: 'New display name for the key. Must be unique within the environment.',
        }),
      ),
      scopes: t.Optional(
        t.Array(t.String(), {
          minItems: 1,
          example: ['environment:deploy'],
          description:
            "Environment scopes that replace the key's current scopes, such as `environment:deploy` or `environment:*`.",
        }),
      ),
    },
    { minProperties: 1, additionalProperties: false },
  ),
  patchEnvironmentsByEnvironmentUuidApiKeysByKeyUuidResponse200: t.Object({
    data: t.Object({
      id: t.Integer({ maximum: 9007199254740991, example: 456 }),
      uuid: t.String({ format: 'uuid', example: '123e4567-e89b-12d3-a456-426614174001' }),
      display_name: t.String({ example: 'provisioned-ci' }),
      scopes: t.Array(t.String(), { example: ['environment:deploy'] }),
      last_used_at: t.Union([t.Date(), t.Null()]),
      created_at: t.Date(),
    }),
  }),
} as const

export type EnvironmentsModel = {
  [k in keyof typeof EnvironmentsModel]: UnwrapSchema<(typeof EnvironmentsModel)[k]>
}
