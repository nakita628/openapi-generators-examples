import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AttachModuleResponseSchema } from '../components'

export const moduleHandler = new Hono().post(
  '/module/auth/v1/token',
  describeRoute({
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#link-attach-by-operation-module-channel-provider',
    },
    tags: ['line-module-attach'],
    operationId: 'attachModule',
    description: 'Attach by operation of the module channel provider',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(AttachModuleResponseSchema),
            example: {
              bot_id: 'U45c5c51f0050ef0f0ee7261d57fd3c56',
              scopes: ['message:send', 'message:receive'],
            },
          },
        },
        description: 'OK',
      },
    },
  }),
  validator(
    'form',
    type({
      grant_type: type('string').describe('authorization_code'),
      code: type('string').describe('Authorization code received from the LINE Platform.'),
      redirect_uri: type('string').describe(
        'Specify the redirect_uri specified in the URL for authentication and authorization.',
      ),
      'code_verifier?': type('string').describe(
        'Specify when using PKCE (Proof Key for Code Exchange) defined in the OAuth 2.0 extension specification as a countermeasure against authorization code interception attacks.',
      ),
      'client_id?': type('string').describe(
        'Instead of using Authorization header, you can use this parameter to specify the channel ID of the module channel.\nYou can find the channel ID of the module channel in the LINE Developers Console.\n',
      ),
      'client_secret?': type('string').describe(
        'Instead of using Authorization header, you can use this parameter to specify the channel secret of the module channel.\nYou can find the channel secret of the module channel in the LINE Developers Console.\n',
      ),
      'region?': type('string').describe(
        'If you specified a value for region in the URL for authentication and authorization, specify the same value.\n',
      ),
      'basic_search_id?': type('string').describe(
        'If you specified a value for basic_search_id in the URL for authentication and authorization, specify the same value.',
      ),
      'scope?': type('string').describe(
        'If you specified a value for scope in the URL for authentication and authorization, specify the same value.',
      ),
      'brand_type?': type('string').describe(
        'If you specified a value for brand_type in the URL for authentication and authorization, specify the same value.',
      ),
    }).describe('request of the attachModule'),
  ),
  (c) => { throw new Error('Not implemented') },
)
