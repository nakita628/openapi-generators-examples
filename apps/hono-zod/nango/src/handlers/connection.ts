import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagsSchema } from '../components'

export const connectionHandler = new Hono()
  .get(
    '/connection',
    sValidator(
      'query',
      z.object({
        connectionId: z.string().exactOptional(),
        search: z.string().exactOptional(),
        endUserId: z.string().exactOptional(),
        endUserOrganizationId: z.string().exactOptional(),
        tags: TagsSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connection',
    sValidator(
      'json',
      z.object({
        connection_id: z
          .string()
          .meta({ description: 'The connection ID used to create the connection.' })
          .exactOptional(),
        provider_config_key: z
          .string()
          .meta({ description: 'The integration ID that you created on Nango.' }),
        access_token: z
          .string()
          .meta({ description: '(OAuth 2, required) Existing access token.' })
          .exactOptional(),
        refresh_token: z
          .string()
          .meta({ description: '(OAuth 2, optional) Pass the refresh token if you have it.' })
          .exactOptional(),
        expires_at: z.iso
          .date()
          .meta({ description: '(OAuth 2, optional) Safer and preferred.' })
          .exactOptional(),
        expires_in: z
          .int()
          .meta({ description: '(OAuth 2, optional) In seconds.' })
          .exactOptional(),
        no_expiration: z
          .boolean()
          .meta({
            description:
              "(OAuth2, optional) If the provider gives access tokens that don't expire, pass in `true` to avoid an import validation error.",
          })
          .exactOptional(),
        oauth_client_id_override: z
          .string()
          .meta({ description: "(OAuth2, optional) Override the integration's OAuth client id" })
          .exactOptional(),
        oauth_client_secret_override: z
          .string()
          .meta({
            description: "(OAuth2, optional) Override the integration's OAuth client secret",
          })
          .exactOptional(),
        oauth_token: z
          .string()
          .meta({
            description: '(OAuth 1, required) The client token to be attached to the connection.',
          })
          .exactOptional(),
        oauth_token_secret: z
          .string()
          .meta({
            description:
              '(OAuth 1, required) The client token secret to be attached to the connection.',
          })
          .exactOptional(),
        metadata: z
          .object({})
          .meta({
            description:
              '(OAuth, required for some APIs) Metadata to be attached to the connection.',
          })
          .exactOptional(),
        connection_config: z
          .object({})
          .meta({
            description:
              '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
          })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: '(Basic, required) username to be attached to the connection.' })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: '(Basic, required) password to be attached to the connection.' })
          .exactOptional(),
        api_key: z
          .string()
          .meta({ description: '(API Key, required) API key to be attached to the connection.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connection/:connectionId',
    sValidator('param', z.object({ connectionId: z.string() })),
    sValidator(
      'query',
      z.object({
        provider_config_key: z.string(),
        force_refresh: z.stringbool().exactOptional(),
        refresh_token: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connection/:connectionId',
    sValidator('param', z.object({ connectionId: z.string() })),
    sValidator('query', z.object({ provider_config_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connection/metadata',
    sValidator(
      'json',
      z.object({
        connection_id: z.xor([
          z
            .string()
            .meta({
              description: 'The connection ID used to set the metadata on.',
              examples: ['connection-123'],
            }),
          z
            .array(z.string().meta({ examples: ['connection-123'] }))
            .meta({
              description:
                'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            }),
        ]),
        provider_config_key: z
          .string()
          .meta({
            description: 'The integration ID used to create the connection (aka Unique Key).',
          }),
        metadata: z.object({}),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/connection/metadata',
    sValidator(
      'json',
      z.object({
        connection_id: z.xor([
          z
            .string()
            .meta({
              description:
                'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
              examples: ['connection-123'],
            }),
          z
            .array(z.string().meta({ examples: ['connection-123'] }))
            .meta({
              description:
                'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            }),
        ]),
        provider_config_key: z
          .string()
          .meta({
            description: 'The integration ID used to create the connection (aka Unique Key).',
          }),
        metadata: z.object({}),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connection/:connectionId/metadata',
    sValidator('param', z.object({ connectionId: z.string() })),
    sValidator('header', z.object({ 'provider-config-key': z.string() })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/connection/:connectionId/metadata',
    sValidator('param', z.object({ connectionId: z.string() })),
    sValidator('header', z.object({ 'provider-config-key': z.string() })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
