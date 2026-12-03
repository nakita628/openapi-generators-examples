import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ApiKeyCredentialsSchema,
  BasicApiCredentialsSchema,
  OAuth1CredentialsSchema,
  OAuth2ClientCredentialsSchema,
  OAuth2CredentialsSchema,
  TbaCredentialsSchema,
  UnauthCredentialsWithTypeSchema,
  TagsSchema,
  EndUserSchema,
} from '../components'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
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
    '/connections',
    tbValidator(
      'json',
      Type.Object({
        provider_config_key: Type.String({
          description: 'The integration ID that you created on Nango.',
        }),
        metadata: Type.Optional(
          Type.Object(
            {},
            {
              description:
                '(OAuth, required for some APIs) Metadata to be attached to the connection.',
            },
          ),
        ),
        connection_id: Type.Optional(
          Type.String({ description: 'The connection ID used to create the connection.' }),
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
        credentials: Type.Union(
          [
            OAuth1CredentialsSchema,
            OAuth2CredentialsSchema,
            BasicApiCredentialsSchema,
            ApiKeyCredentialsSchema,
            OAuth2ClientCredentialsSchema,
            UnauthCredentialsWithTypeSchema,
            TbaCredentialsSchema,
            Type.Object(
              { type: Type.Literal('APP'), app_id: Type.String(), installation_id: Type.String() },
              { additionalProperties: false },
            ),
          ],
          { description: 'The credentials to be attached to the connection.' },
        ),
        tags: Type.Optional(TagsSchema),
        end_user: Type.Optional(EndUserSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:connectionId',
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
        refresh_github_app_jwt_token: Type.Optional(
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
    '/connections/:connectionId',
    tbValidator('param', Type.Object({ connectionId: Type.String() })),
    tbValidator('query', Type.Object({ provider_config_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/connections/:connectionId',
    tbValidator('param', Type.Object({ connectionId: Type.String() })),
    tbValidator('query', Type.Object({ provider_config_key: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        tags: Type.Optional(TagsSchema),
        webhook_url_override: Type.Optional(
          Type.String({
            description:
              "Override the environment's webhook URLs for this connection. When set, this connection's webhooks are sent only to this URL. Pass an empty string to clear the override.\n",
          }),
        ),
        end_user: Type.Optional(EndUserSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connections/metadata',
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
    '/connections/metadata',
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
    '/connections/:connectionId/tools/:name/calls',
    tbValidator('param', Type.Object({ connectionId: Type.String(), name: Type.String() })),
    tbValidator('header', Type.Object({ 'provider-config-key': Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object(
        {
          input: Type.Optional(
            Type.Any({
              description: "Input matching the tool's schema. Omit for tools that take no input.",
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
