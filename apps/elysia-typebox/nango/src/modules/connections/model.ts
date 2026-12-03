import { t, type UnwrapSchema } from 'elysia'
import {
  ApiKeyCredentialsSchema,
  BasicApiCredentialsSchema,
  ConnectionEndUserSchema,
  ConnectionErrorSchema,
  EndUserSchema,
  OAuth1CredentialsSchema,
  OAuth2ClientCredentialsSchema,
  OAuth2CredentialsSchema,
  TagsSchema,
  TbaCredentialsSchema,
  UnauthCredentialsWithTypeSchema,
} from '../../components/schemas'

export const ConnectionsModel = {
  getConnectionsQuery: t.Object({
    connectionId: t.Optional(t.String()),
    search: t.Optional(t.String()),
    endUserId: t.Optional(t.String()),
    endUserOrganizationId: t.Optional(t.String()),
    tags: t.Optional(TagsSchema),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getConnectionsResponse200: t.Object({
    connections: t.Array(
      t.Object({
        id: t.Integer({
          maximum: 9007199254740991,
          description: 'The internal Nango ID used for the connection.',
        }),
        connection_id: t.String({
          description: 'The connection ID used to create the connection.',
        }),
        provider: t.String({ description: 'The Nango API Configuration.' }),
        provider_config_key: t.String({
          description:
            'The integration ID used to create the connection (aka Unique Key, Provider Config Key).',
        }),
        created: t.String({ description: 'Connection creation date.' }),
        metadata: t.Union([t.Object({}), t.Null()], {
          description: 'Custom metadata attached to the connection',
        }),
        tags: TagsSchema,
        errors: t.Array(ConnectionErrorSchema, {
          description:
            'List of connection errors. Ex:\n- Connection credentials are invalid (type=auth)\n- Last sync for the connection has failed (type=sync)\n',
        }),
        end_user: t.Optional(t.Union([ConnectionEndUserSchema, t.Null()], { deprecated: true })),
      }),
    ),
  }),
  postConnectionsBody: t.Object({
    provider_config_key: t.String({ description: 'The integration ID that you created on Nango.' }),
    metadata: t.Optional(
      t.Object(
        {},
        {
          description: '(OAuth, required for some APIs) Metadata to be attached to the connection.',
        },
      ),
    ),
    connection_id: t.Optional(
      t.String({ description: 'The connection ID used to create the connection.' }),
    ),
    connection_config: t.Optional(
      t.Object(
        {},
        {
          description:
            '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
        },
      ),
    ),
    credentials: t.Union(
      [
        OAuth1CredentialsSchema,
        OAuth2CredentialsSchema,
        BasicApiCredentialsSchema,
        ApiKeyCredentialsSchema,
        OAuth2ClientCredentialsSchema,
        UnauthCredentialsWithTypeSchema,
        TbaCredentialsSchema,
        t.Object(
          { type: t.Literal('APP'), app_id: t.String(), installation_id: t.String() },
          { additionalProperties: false, title: 'GitHub App' },
        ),
      ],
      { description: 'The credentials to be attached to the connection.' },
    ),
    tags: t.Optional(TagsSchema),
    end_user: t.Optional(EndUserSchema),
  }),
  getConnectionsByConnectionIdParams: t.Object({ connectionId: t.String() }),
  getConnectionsByConnectionIdQuery: t.Object({
    provider_config_key: t.String(),
    force_refresh: t.Optional(t.Boolean()),
    refresh_token: t.Optional(t.Boolean()),
    refresh_github_app_jwt_token: t.Optional(t.Boolean()),
  }),
  getConnectionsByConnectionIdResponse424: t.Object({
    error: t.Optional(
      t.Object({
        code: t.Optional(t.String({ description: 'The error code' })),
        message: t.Optional(t.String({ description: 'A human-readable error message' })),
      }),
    ),
  }),
  deleteConnectionsByConnectionIdParams: t.Object({ connectionId: t.String() }),
  deleteConnectionsByConnectionIdQuery: t.Object({ provider_config_key: t.String() }),
  deleteConnectionsByConnectionIdResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  patchConnectionsByConnectionIdParams: t.Object({ connectionId: t.String() }),
  patchConnectionsByConnectionIdQuery: t.Object({ provider_config_key: t.String() }),
  patchConnectionsByConnectionIdBody: t.Object({
    tags: t.Optional(TagsSchema),
    webhook_url_override: t.Optional(
      t.String({
        description:
          "Override the environment's webhook URLs for this connection. When set, this connection's webhooks are sent only to this URL. Pass an empty string to clear the override.\n",
      }),
    ),
    end_user: t.Optional(EndUserSchema),
  }),
  patchConnectionsByConnectionIdResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postConnectionsMetadataBody: t.Object({
    connection_id: t.Union([
      t.String({
        example: 'connection-123',
        description: 'The connection ID used to set the metadata on.',
      }),
      t.Array(t.String({ example: 'connection-123' }), {
        description:
          'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
      }),
    ]),
    provider_config_key: t.String({
      description: 'The integration ID used to create the connection (aka Unique Key).',
    }),
    metadata: t.Object({}),
  }),
  postConnectionsMetadataResponse201: t.Object({
    connection_id: t.Optional(
      t.Union([
        t.String({
          example: 'connection-123',
          description:
            'The connection ID used to set the metadata on. Returns an array of connection ids if an array is passed in.',
        }),
        t.Array(t.String({ example: 'connection-123' }), {
          description:
            'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        }),
      ]),
    ),
    provider_config_key: t.Optional(
      t.String({
        description: 'The integration ID used to create the connection (aka Unique Key).',
      }),
    ),
    metadata: t.Optional(t.Object({})),
  }),
  postConnectionsMetadataResponse400: t.Object({ message: t.Optional(t.String()) }),
  patchConnectionsMetadataBody: t.Object({
    connection_id: t.Union([
      t.String({
        example: 'connection-123',
        description:
          'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
      }),
      t.Array(t.String({ example: 'connection-123' }), {
        description:
          'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
      }),
    ]),
    provider_config_key: t.String({
      description: 'The integration ID used to create the connection (aka Unique Key).',
    }),
    metadata: t.Object({}),
  }),
  patchConnectionsMetadataResponse200: t.Object({
    connection_id: t.Optional(
      t.Union([
        t.String({
          example: 'connection-123',
          description:
            'The connection ID used to update the metadata on. Returns an array of connection ids if an array is passed in.',
        }),
        t.Array(t.String({ example: 'connection-123' }), {
          description:
            'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        }),
      ]),
    ),
    provider_config_key: t.Optional(
      t.String({
        description: 'The integration ID used to create the connection (aka Unique Key).',
      }),
    ),
    metadata: t.Optional(t.Object({})),
  }),
  patchConnectionsMetadataResponse400: t.Object({ message: t.Optional(t.String()) }),
  callToolParams: t.Object({ connectionId: t.String(), name: t.String() }),
  callToolHeaders: t.Object({ 'provider-config-key': t.Optional(t.String()) }),
  callToolBody: t.Object({ input: t.Optional(t.Unknown()) }, { additionalProperties: false }),
  callToolResponse200: t.Unknown(),
} as const

export type ConnectionsModel = {
  [k in keyof typeof ConnectionsModel]: UnwrapSchema<(typeof ConnectionsModel)[k]>
}
