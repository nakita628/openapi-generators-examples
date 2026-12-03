import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    '/connections',
    sValidator(
      'json',
      z.object({
        provider_config_key: z
          .string()
          .meta({ description: 'The integration ID that you created on Nango.' }),
        metadata: z
          .object({})
          .meta({
            description:
              '(OAuth, required for some APIs) Metadata to be attached to the connection.',
          })
          .exactOptional(),
        connection_id: z
          .string()
          .meta({ description: 'The connection ID used to create the connection.' })
          .exactOptional(),
        connection_config: z
          .object({})
          .meta({
            description:
              '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
          })
          .exactOptional(),
        credentials: z
          .union([
            OAuth1CredentialsSchema,
            OAuth2CredentialsSchema,
            BasicApiCredentialsSchema,
            ApiKeyCredentialsSchema,
            OAuth2ClientCredentialsSchema,
            UnauthCredentialsWithTypeSchema,
            TbaCredentialsSchema,
            z.strictObject({
              type: z.literal('APP'),
              app_id: z.string(),
              installation_id: z.string(),
            }),
          ])
          .meta({ description: 'The credentials to be attached to the connection.' }),
        tags: TagsSchema.exactOptional(),
        end_user: EndUserSchema.meta({
          description: 'Deprecated, use tags instead',
          deprecated: true,
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:connectionId',
    sValidator('param', z.object({ connectionId: z.string() })),
    sValidator(
      'query',
      z.object({
        provider_config_key: z.string(),
        force_refresh: z.stringbool().exactOptional(),
        refresh_token: z.stringbool().exactOptional(),
        refresh_github_app_jwt_token: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connections/:connectionId',
    sValidator('param', z.object({ connectionId: z.string() })),
    sValidator('query', z.object({ provider_config_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/connections/:connectionId',
    sValidator('param', z.object({ connectionId: z.string() })),
    sValidator('query', z.object({ provider_config_key: z.string() })),
    sValidator(
      'json',
      z.object({
        tags: TagsSchema.exactOptional(),
        webhook_url_override: z
          .string()
          .meta({
            description:
              "Override the environment's webhook URLs for this connection. When set, this connection's webhooks are sent only to this URL. Pass an empty string to clear the override.\n",
          })
          .exactOptional(),
        end_user: EndUserSchema.meta({
          description: 'Deprecated, use tags instead',
          deprecated: true,
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connections/metadata',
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
    '/connections/metadata',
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
    '/connections/:connectionId/tools/:name/calls',
    sValidator('param', z.object({ connectionId: z.string(), name: z.string() })),
    sValidator('header', z.object({ 'provider-config-key': z.string().exactOptional() })),
    sValidator(
      'json',
      z.strictObject({
        input: z
          .any()
          .meta({
            description: "Input matching the tool's schema. Omit for tools that take no input.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
