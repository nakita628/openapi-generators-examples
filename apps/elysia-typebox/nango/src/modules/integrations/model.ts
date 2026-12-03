import { t, type UnwrapSchema } from 'elysia'
import {
  IntegrationSchema,
  IntegrationCredentialsInputSchema,
  IntegrationFullSchema,
  IntegrationNangoManagedCredentialsInputSchema,
  ListedNangoFunctionSchema,
} from '../../components/schemas'

export const IntegrationsModel = {
  getIntegrationsResponse200: t.Object({ data: t.Array(IntegrationSchema) }),
  postIntegrationsBody: t.Object({
    unique_key: t.String({
      description:
        'A unique integration ID, which you will use in the other API calls to reference this integration.',
    }),
    provider: t.String({ description: 'The provider unique name.' }),
    display_name: t.Optional(t.String({ description: 'The integration display name.' })),
    forward_webhooks: t.Optional(
      t.Boolean({
        description: 'Whether to forward webhooks received for this integration. Defaults to true.',
      }),
    ),
    credentials: t.Optional(
      t.Union([IntegrationCredentialsInputSchema, IntegrationNangoManagedCredentialsInputSchema], {
        description:
          'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
      }),
    ),
    integration_config: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
      }),
    ),
    custom: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Rejected for providers that declare one; use `integration_config` instead.\n',
      }),
    ),
  }),
  postIntegrationsResponse200: t.Object({ data: IntegrationSchema }),
  postIntegrationsQuickstartBody: t.Object({
    unique_key: t.String({
      description:
        'A unique integration ID, which you will use in the other API calls to reference this integration.',
    }),
    provider: t.String({ description: 'The provider unique name.' }),
    display_name: t.Optional(t.String({ description: 'The integration display name.' })),
    forward_webhooks: t.Optional(
      t.Boolean({ description: 'Whether to forward webhooks for this integration.' }),
    ),
  }),
  postIntegrationsQuickstartResponse200: t.Object({ data: IntegrationSchema }),
  getIntegrationsByUniqueKeyParams: t.Object({ uniqueKey: t.String() }),
  getIntegrationsByUniqueKeyQuery: t.Object({
    include: t.Optional(t.Array(t.UnionEnum(['webhook', 'credentials'], { default: undefined }))),
  }),
  getIntegrationsByUniqueKeyResponse200: t.Object({ data: IntegrationFullSchema }),
  deleteIntegrationsByUniqueKeyParams: t.Object({ uniqueKey: t.String() }),
  deleteIntegrationsByUniqueKeyResponse200: t.Object({ success: t.Boolean() }),
  patchIntegrationsByUniqueKeyParams: t.Object({ uniqueKey: t.String() }),
  patchIntegrationsByUniqueKeyBody: t.Object({
    unique_key: t.Optional(
      t.String({
        description:
          'A unique integration ID, which you will use in the other API calls to reference this integration.',
      }),
    ),
    display_name: t.Optional(t.String({ description: 'The integration display name.' })),
    forward_webhooks: t.Optional(
      t.Boolean({ description: 'Whether to forward webhooks received for this integration.' }),
    ),
    credentials: t.Optional(IntegrationCredentialsInputSchema),
    integration_config: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
      }),
    ),
    custom: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Merged with existing values. Rejected for providers that declare one; use `integration_config` instead.\n',
      }),
    ),
  }),
  patchIntegrationsByUniqueKeyResponse200: t.Object({ data: IntegrationSchema }),
  getIntegrationsByUniqueKeyFunctionsParams: t.Object({ uniqueKey: t.String() }),
  getIntegrationsByUniqueKeyFunctionsQuery: t.Object({
    type: t.Optional(t.UnionEnum(['sync', 'on-event', 'tool'], { default: undefined })),
    search: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
  }),
  getIntegrationsByUniqueKeyFunctionsResponse200: t.Object({
    data: t.Array(ListedNangoFunctionSchema),
    pagination: t.Object({
      total: t.Integer({ maximum: 9007199254740991 }),
      page: t.Integer({ maximum: 9007199254740991 }),
      limit: t.Integer({ maximum: 9007199254740991 }),
    }),
  }),
  getIntegrationsByUniqueKeyFunctionsByNameParams: t.Object({
    uniqueKey: t.String(),
    name: t.String(),
  }),
  getIntegrationsByUniqueKeyFunctionsByNameQuery: t.Object({
    type: t.Optional(t.UnionEnum(['sync', 'on-event', 'tool'], { default: undefined })),
  }),
  getIntegrationsByUniqueKeyFunctionsByNameResponse200: t.Object({
    data: ListedNangoFunctionSchema,
  }),
  deleteIntegrationsByUniqueKeyFunctionsByNameParams: t.Object({
    uniqueKey: t.String(),
    name: t.String(),
  }),
  deleteIntegrationsByUniqueKeyFunctionsByNameQuery: t.Object({
    type: t.UnionEnum(['action', 'sync', 'tool', 'function'], { default: undefined }),
  }),
  deleteIntegrationsByUniqueKeyFunctionsByNameResponse200: t.Object({
    data: t.Object({ success: t.Boolean() }),
  }),
  deleteIntegrationsByUniqueKeyFunctionsByNameResponse400: t.Object({
    error: t.Optional(
      t.Object({
        code: t.Optional(
          t.UnionEnum(['function_managed_by_deploy', 'invalid_request'], { default: undefined }),
        ),
        message: t.Optional(t.String()),
      }),
    ),
  }),
  getIntegrationsByUniqueKeyFunctionsByNameCodeParams: t.Object({
    uniqueKey: t.String(),
    name: t.String(),
  }),
  getIntegrationsByUniqueKeyFunctionsByNameCodeQuery: t.Object({
    type: t.Optional(t.UnionEnum(['sync', 'on-event', 'tool'], { default: undefined })),
  }),
  getIntegrationsByUniqueKeyFunctionsByNameCodeResponse200: t.Object({
    type: t.UnionEnum(['sync', 'action', 'on-event', 'tool'], {
      description: 'The function type. `action` is deprecated.',
      default: undefined,
    }),
    code: t.String({ description: 'The TypeScript source code of the function.' }),
  }),
} as const

export type IntegrationsModel = {
  [k in keyof typeof IntegrationsModel]: UnwrapSchema<(typeof IntegrationsModel)[k]>
}
