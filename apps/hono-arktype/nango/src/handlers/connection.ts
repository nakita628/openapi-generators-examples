import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TagsSchema } from '../components'

export const connectionHandler = new Hono()
  .get(
    '/connection',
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
    '/connection',
    sValidator(
      'json',
      type({
        'connection_id?': type('string').describe(
          'The connection ID used to create the connection.',
        ),
        provider_config_key: type('string').describe(
          'The integration ID that you created on Nango.',
        ),
        'access_token?': type('string').describe('(OAuth 2, required) Existing access token.'),
        'refresh_token?': type('string').describe(
          '(OAuth 2, optional) Pass the refresh token if you have it.',
        ),
        'expires_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('(OAuth 2, optional) Safer and preferred.'),
        'expires_in?': type('number.integer').describe('(OAuth 2, optional) In seconds.'),
        'no_expiration?': type('boolean').describe(
          "(OAuth2, optional) If the provider gives access tokens that don't expire, pass in `true` to avoid an import validation error.",
        ),
        'oauth_client_id_override?': type('string').describe(
          "(OAuth2, optional) Override the integration's OAuth client id",
        ),
        'oauth_client_secret_override?': type('string').describe(
          "(OAuth2, optional) Override the integration's OAuth client secret",
        ),
        'oauth_token?': type('string').describe(
          '(OAuth 1, required) The client token to be attached to the connection.',
        ),
        'oauth_token_secret?': type('string').describe(
          '(OAuth 1, required) The client token secret to be attached to the connection.',
        ),
        'metadata?': type({}).describe(
          '(OAuth, required for some APIs) Metadata to be attached to the connection.',
        ),
        'connection_config?': type({}).describe(
          '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
        ),
        'username?': type('string').describe(
          '(Basic, required) username to be attached to the connection.',
        ),
        'password?': type('string').describe(
          '(Basic, required) password to be attached to the connection.',
        ),
        'api_key?': type('string').describe(
          '(API Key, required) API key to be attached to the connection.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connection/:connectionId',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connection/:connectionId',
    sValidator('param', type({ connectionId: 'string' })),
    sValidator('query', type({ provider_config_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connection/metadata',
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
    '/connection/metadata',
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
    '/connection/:connectionId/metadata',
    sValidator('param', type({ connectionId: 'string' })),
    sValidator('header', type({ 'provider-config-key': 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/connection/:connectionId/metadata',
    sValidator('param', type({ connectionId: 'string' })),
    sValidator('header', type({ 'provider-config-key': 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
