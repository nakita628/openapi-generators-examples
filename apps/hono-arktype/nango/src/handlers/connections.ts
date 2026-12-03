import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'connectionId?': 'string',
        'search?': 'string',
        'endUserId?': 'string',
        'endUserOrganizationId?': 'string',
        'tags?': TagsSchema,
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connections',
    sValidator(
      'json',
      type({
        provider_config_key: type('string').describe(
          'The integration ID that you created on Nango.',
        ),
        'metadata?': type({}).describe(
          '(OAuth, required for some APIs) Metadata to be attached to the connection.',
        ),
        'connection_id?': type('string').describe(
          'The connection ID used to create the connection.',
        ),
        'connection_config?': type({}).describe(
          '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
        ),
        credentials: type(
          type(
            type(
              type(
                type(
                  type(type(OAuth1CredentialsSchema).or(OAuth2CredentialsSchema)).or(
                    BasicApiCredentialsSchema,
                  ),
                ).or(ApiKeyCredentialsSchema),
              ).or(OAuth2ClientCredentialsSchema),
            ).or(UnauthCredentialsWithTypeSchema),
          ).or(TbaCredentialsSchema),
        )
          .or(type({ type: "'APP'", app_id: 'string', installation_id: 'string', '+': 'reject' }))
          .describe('The credentials to be attached to the connection.'),
        'tags?': TagsSchema,
        'end_user?': EndUserSchema.describe('Deprecated, use tags instead'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:connectionId',
    sValidator('param', type({ connectionId: 'string' })),
    sValidator(
      'query',
      type({
        provider_config_key: 'string',
        'force_refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'refresh_token?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'refresh_github_app_jwt_token?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connections/:connectionId',
    sValidator('param', type({ connectionId: 'string' })),
    sValidator('query', type({ provider_config_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/connections/:connectionId',
    sValidator('param', type({ connectionId: 'string' })),
    sValidator('query', type({ provider_config_key: 'string' })),
    sValidator(
      'json',
      type({
        'tags?': TagsSchema,
        'webhook_url_override?': type('string').describe(
          "Override the environment's webhook URLs for this connection. When set, this connection's webhooks are sent only to this URL. Pass an empty string to clear the override.\n",
        ),
        'end_user?': EndUserSchema.describe('Deprecated, use tags instead'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connections/metadata',
    sValidator(
      'json',
      type({
        connection_id: type(
          type('string').describe('The connection ID used to set the metadata on.'),
        ).or(
          type('string[]').describe(
            'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
          ),
        ),
        provider_config_key: type('string').describe(
          'The integration ID used to create the connection (aka Unique Key).',
        ),
        metadata: type({}),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/connections/metadata',
    sValidator(
      'json',
      type({
        connection_id: type(
          type('string').describe(
            'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
          ),
        ).or(
          type('string[]').describe(
            'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
          ),
        ),
        provider_config_key: type('string').describe(
          'The integration ID used to create the connection (aka Unique Key).',
        ),
        metadata: type({}),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connections/:connectionId/tools/:name/calls',
    sValidator('param', type({ connectionId: 'string', name: 'string' })),
    sValidator('header', type({ 'provider-config-key?': 'string' })),
    sValidator(
      'json',
      type({
        'input?': type('unknown').describe(
          "Input matching the tool's schema. Omit for tools that take no input.",
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
