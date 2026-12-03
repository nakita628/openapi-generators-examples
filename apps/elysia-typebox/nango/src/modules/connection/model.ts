import { t, type UnwrapSchema } from 'elysia'
import {
  ConnectionEndUserSchema,
  ConnectionErrorSchema,
  TagsSchema,
} from '../../components/schemas'

export const ConnectionModel = {
  getConnectionQuery: t.Object({
    connectionId: t.Optional(t.String()),
    search: t.Optional(t.String()),
    endUserId: t.Optional(t.String()),
    endUserOrganizationId: t.Optional(t.String()),
    tags: t.Optional(TagsSchema),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getConnectionResponse200: t.Object({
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
  postConnectionBody: t.Object({
    connection_id: t.Optional(
      t.String({ description: 'The connection ID used to create the connection.' }),
    ),
    provider_config_key: t.String({ description: 'The integration ID that you created on Nango.' }),
    access_token: t.Optional(
      t.String({ description: '(OAuth 2, required) Existing access token.' }),
    ),
    refresh_token: t.Optional(
      t.String({ description: '(OAuth 2, optional) Pass the refresh token if you have it.' }),
    ),
    expires_at: t.Optional(t.Date({ description: '(OAuth 2, optional) Safer and preferred.' })),
    expires_in: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '(OAuth 2, optional) In seconds.' }),
    ),
    no_expiration: t.Optional(
      t.Boolean({
        description:
          "(OAuth2, optional) If the provider gives access tokens that don't expire, pass in `true` to avoid an import validation error.",
      }),
    ),
    oauth_client_id_override: t.Optional(
      t.String({ description: "(OAuth2, optional) Override the integration's OAuth client id" }),
    ),
    oauth_client_secret_override: t.Optional(
      t.String({
        description: "(OAuth2, optional) Override the integration's OAuth client secret",
      }),
    ),
    oauth_token: t.Optional(
      t.String({
        description: '(OAuth 1, required) The client token to be attached to the connection.',
      }),
    ),
    oauth_token_secret: t.Optional(
      t.String({
        description:
          '(OAuth 1, required) The client token secret to be attached to the connection.',
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          description: '(OAuth, required for some APIs) Metadata to be attached to the connection.',
        },
      ),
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
    username: t.Optional(
      t.String({ description: '(Basic, required) username to be attached to the connection.' }),
    ),
    password: t.Optional(
      t.String({ description: '(Basic, required) password to be attached to the connection.' }),
    ),
    api_key: t.Optional(
      t.String({ description: '(API Key, required) API key to be attached to the connection.' }),
    ),
  }),
  postConnectionResponse400: t.Object({ message: t.Optional(t.String()) }),
  getConnectionByConnectionIdParams: t.Object({ connectionId: t.String() }),
  getConnectionByConnectionIdQuery: t.Object({
    provider_config_key: t.String(),
    force_refresh: t.Optional(t.Boolean()),
    refresh_token: t.Optional(t.Boolean()),
  }),
  getConnectionByConnectionIdResponse400: t.Object({ message: t.Optional(t.String()) }),
  getConnectionByConnectionIdResponse404: t.Object({ message: t.Optional(t.String()) }),
  getConnectionByConnectionIdResponse424: t.Object({
    error: t.Optional(
      t.Object({
        code: t.Optional(t.String({ description: 'The error code' })),
        message: t.Optional(t.String({ description: 'A human-readable error message' })),
      }),
    ),
  }),
  deleteConnectionByConnectionIdParams: t.Object({ connectionId: t.String() }),
  deleteConnectionByConnectionIdQuery: t.Object({ provider_config_key: t.String() }),
  deleteConnectionByConnectionIdResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  deleteConnectionByConnectionIdResponse400: t.Object({ message: t.Optional(t.String()) }),
  deleteConnectionByConnectionIdResponse404: t.Object({ message: t.Optional(t.String()) }),
  postConnectionMetadataBody: t.Object({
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
  postConnectionMetadataResponse201: t.Object({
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
  postConnectionMetadataResponse400: t.Object({ message: t.Optional(t.String()) }),
  patchConnectionMetadataBody: t.Object({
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
  patchConnectionMetadataResponse200: t.Object({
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
  postConnectionByConnectionIdMetadataParams: t.Object({ connectionId: t.String() }),
  postConnectionByConnectionIdMetadataHeaders: t.Object({ 'provider-config-key': t.String() }),
  postConnectionByConnectionIdMetadataBody: t.Object({}),
  patchConnectionByConnectionIdMetadataParams: t.Object({ connectionId: t.String() }),
  patchConnectionByConnectionIdMetadataHeaders: t.Object({ 'provider-config-key': t.String() }),
  patchConnectionByConnectionIdMetadataBody: t.Object({}),
  patchConnectionByConnectionIdMetadataResponse200: t.Object({}),
} as const

export type ConnectionModel = {
  [k in keyof typeof ConnectionModel]: UnwrapSchema<(typeof ConnectionModel)[k]>
}
