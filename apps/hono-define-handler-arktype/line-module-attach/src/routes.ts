import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AttachModuleResponseSchema = type({
  bot_id: type('string').describe('User ID of the bot on the LINE Official Account.'),
  scopes: type('string[]').describe(
    'Permissions (scope) granted by the LINE Official Account admin.',
  ),
}).describe('Attach by operation of the module channel provider')

export type AttachModuleResponse = typeof AttachModuleResponseSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const postModuleAuthV1TokenHandler = defineHandler({
  form: {
    '~standard': type({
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
    }).describe('request of the attachModule')['~standard'],
  },
  response: { '~standard': AttachModuleResponseSchema['~standard'] },
})
