import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagsSchema } from '../components'

export const connectionHandler = new Hono()
  .get(
    '/connection',
    tbValidator(
      'query',
      Type.Object({
        connectionId: Type.Optional(Type.String()),
        search: Type.Optional(Type.String()),
        endUserId: Type.Optional(Type.String()),
        endUserOrganizationId: Type.Optional(Type.String()),
        tags: Type.Optional(TagsSchema),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connection',
    tbValidator(
      'json',
      Type.Object({
        connection_id: Type.Optional(
          Type.String({ description: 'The connection ID used to create the connection.' }),
        ),
        provider_config_key: Type.String({
          description: 'The integration ID that you created on Nango.',
        }),
        access_token: Type.Optional(
          Type.String({ description: '(OAuth 2, required) Existing access token.' }),
        ),
        refresh_token: Type.Optional(
          Type.String({
            description: '(OAuth 2, optional) Pass the refresh token if you have it.',
          }),
        ),
        expires_at: Type.Optional(
          Type.String({ format: 'date', description: '(OAuth 2, optional) Safer and preferred.' }),
        ),
        expires_in: Type.Optional(Type.Integer({ description: '(OAuth 2, optional) In seconds.' })),
        no_expiration: Type.Optional(
          Type.Boolean({
            description:
              "(OAuth2, optional) If the provider gives access tokens that don't expire, pass in `true` to avoid an import validation error.",
          }),
        ),
        oauth_client_id_override: Type.Optional(
          Type.String({
            description: "(OAuth2, optional) Override the integration's OAuth client id",
          }),
        ),
        oauth_client_secret_override: Type.Optional(
          Type.String({
            description: "(OAuth2, optional) Override the integration's OAuth client secret",
          }),
        ),
        oauth_token: Type.Optional(
          Type.String({
            description: '(OAuth 1, required) The client token to be attached to the connection.',
          }),
        ),
        oauth_token_secret: Type.Optional(
          Type.String({
            description:
              '(OAuth 1, required) The client token secret to be attached to the connection.',
          }),
        ),
        metadata: Type.Optional(
          Type.Object(
            {},
            {
              description:
                '(OAuth, required for some APIs) Metadata to be attached to the connection.',
            },
          ),
        ),
        connection_config: Type.Optional(
          Type.Object(
            {},
            {
              description:
                '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
            },
          ),
        ),
        username: Type.Optional(
          Type.String({
            description: '(Basic, required) username to be attached to the connection.',
          }),
        ),
        password: Type.Optional(
          Type.String({
            description: '(Basic, required) password to be attached to the connection.',
          }),
        ),
        api_key: Type.Optional(
          Type.String({
            description: '(API Key, required) API key to be attached to the connection.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connection/:connectionId',
    tbValidator('param', Type.Object({ connectionId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        provider_config_key: Type.String(),
        force_refresh: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        refresh_token: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/connection/:connectionId',
    tbValidator('param', Type.Object({ connectionId: Type.String() })),
    tbValidator('query', Type.Object({ provider_config_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connection/metadata',
    tbValidator(
      'json',
      Type.Object({
        connection_id: Type.Union([
          Type.String({
            description: 'The connection ID used to set the metadata on.',
            examples: ['connection-123'],
          }),
          Type.Array(Type.String({ examples: ['connection-123'] }), {
            description:
              'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
          }),
        ]),
        provider_config_key: Type.String({
          description: 'The integration ID used to create the connection (aka Unique Key).',
        }),
        metadata: Type.Object({}),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/connection/metadata',
    tbValidator(
      'json',
      Type.Object({
        connection_id: Type.Union([
          Type.String({
            description:
              'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
            examples: ['connection-123'],
          }),
          Type.Array(Type.String({ examples: ['connection-123'] }), {
            description:
              'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
          }),
        ]),
        provider_config_key: Type.String({
          description: 'The integration ID used to create the connection (aka Unique Key).',
        }),
        metadata: Type.Object({}),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connection/:connectionId/metadata',
    tbValidator('param', Type.Object({ connectionId: Type.String() })),
    tbValidator('header', Type.Object({ 'provider-config-key': Type.String() })),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/connection/:connectionId/metadata',
    tbValidator('param', Type.Object({ connectionId: Type.String() })),
    tbValidator('header', Type.Object({ 'provider-config-key': Type.String() })),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
