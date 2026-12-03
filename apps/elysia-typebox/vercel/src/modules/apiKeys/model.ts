import { t, type UnwrapSchema } from 'elysia'
import { APIKeySchema, APIKeyQuotaSchema } from '../../components/schemas'

export const ApiKeysModel = {
  createApiKeysBody: t.Object({
    purpose: t.String({
      description: "The API key's purpose, which restricts how it can be used.",
    }),
    projectId: t.Optional(
      t.String({
        example: 'prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB',
        description: 'An optional project to restrict the API key to.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'API Key for App 123',
        description: 'An optional name for the API key.',
      }),
    ),
    expiresAt: t.Optional(
      t.Number({
        description: "The API key's expiration, expressed as a UNIX timestamp in milliseconds.",
      }),
    ),
    aiGatewayQuota: t.Optional(
      t.Object(
        {
          limitAmount: t.Number({ minimum: 1, description: 'The quota limit amount.' }),
          includeByokInQuota: t.Optional(
            t.Boolean({
              description: 'Whether to include BYOK (Bring Your Own Key) usage in the quota.',
              default: false,
            }),
          ),
          refreshPeriod: t.Optional(
            t.UnionEnum(['daily', 'weekly', 'monthly', 'none'], {
              description: 'How often the quota refreshes.',
              default: 'none',
            }),
          ),
          alertThresholds: t.Optional(
            t.Array(t.UnionEnum([50, 75, 100], { default: undefined }), {
              description:
                'Spend percentages (a subset of [50, 75, 100]) at which to send a spend alert.',
            }),
          ),
        },
        { description: 'Optional AI Gateway quota configuration for the API key.' },
      ),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          description:
            "Optional generic metadata for the API key. The accepted shape depends on the key's `purpose` and is validated on creation; for `ai-gateway` keys this accepts `environment`.",
        },
      ),
    ),
  }),
  createApiKeysResponse200: t.Object({
    apiKeyString: t.String({
      example: 'uRKJSTt0L4RaSkiMj41QTkxM',
      description:
        "The API key's actual value. This value is only provided in this response, and can never be retrieved again in the future. Be sure to save it somewhere safe!",
    }),
    apiKey: APIKeySchema,
  }),
  createApiKeysResponse401: t.Object({
    error: t.Object({ code: t.String(), message: t.String() }),
  }),
  createApiKeysResponse403: t.Object({
    error: t.Object({ code: t.String(), message: t.String() }),
  }),
  createApiKeysResponse429: t.Object({
    error: t.Object({ code: t.String(), name: t.String(), message: t.String(), limit: t.Number() }),
  }),
  createApiKeysResponse500: t.Object({
    error: t.Object({ code: t.String(), message: t.String() }),
  }),
  updateApiKeyQuotaParams: t.Object({
    apiKeyID: t.String({ description: 'The ID of the API key whose quota should be updated.' }),
  }),
  updateApiKeyQuotaBody: t.Object({
    limitAmount: t.Optional(
      t.Number({
        minimum: 1,
        description: 'The quota limit amount. Required if the quota does not yet exist.',
      }),
    ),
    includeByokInQuota: t.Optional(
      t.Boolean({
        description: 'Whether BYOK (Bring Your Own Key) usage counts against the quota.',
      }),
    ),
    refreshPeriod: t.Optional(
      t.UnionEnum(['daily', 'weekly', 'monthly', 'none'], {
        description: 'How often the quota refreshes.',
        default: undefined,
      }),
    ),
    active: t.Optional(t.Boolean({ description: 'Whether the quota is currently active.' })),
    archived: t.Optional(
      t.Boolean({
        description:
          'Set to true to archive (soft-delete) the quota. The api key itself is unaffected.',
      }),
    ),
    alertThresholds: t.Optional(
      t.Array(t.UnionEnum([50, 75, 100], { default: undefined }), {
        description:
          'Spend percentages (a subset of [50, 75, 100]) at which to send a spend alert. Pass an empty array to disable alerts.',
      }),
    ),
    justification: t.Optional(
      t.String({
        description:
          'Why the budget is being changed, up to 500 characters. Recorded in the activity log and audit log drains.',
      }),
    ),
  }),
  updateApiKeyQuotaResponse200: t.Object({ apiKey: APIKeySchema, quota: APIKeyQuotaSchema }),
  updateApiKeyQuotaResponse401: t.Object({
    error: t.Object({ code: t.String(), message: t.String() }),
  }),
  updateApiKeyQuotaResponse403: t.Object({
    error: t.Object({ code: t.String(), message: t.String() }),
  }),
  updateApiKeyQuotaResponse429: t.Object({
    error: t.Object({ code: t.String(), name: t.String(), message: t.String(), limit: t.Number() }),
  }),
  updateApiKeyQuotaResponse500: t.Object({
    error: t.Object({ code: t.String(), message: t.String() }),
  }),
} as const

export type ApiKeysModel = {
  [k in keyof typeof ApiKeysModel]: UnwrapSchema<(typeof ApiKeysModel)[k]>
}
