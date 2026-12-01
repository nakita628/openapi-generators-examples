import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AttachModuleResponseSchema = v.pipe(
  v.object({
    bot_id: v.pipe(v.string(), v.description('User ID of the bot on the LINE Official Account.')),
    scopes: v.pipe(
      v.array(v.string()),
      v.description('Permissions (scope) granted by the LINE Official Account admin.'),
    ),
  }),
  v.description('Attach by operation of the module channel provider'),
  v.metadata({
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#link-attach-by-operation-module-channel-provider',
    },
  }),
)

export type AttachModuleResponse = v.InferOutput<typeof AttachModuleResponseSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const postModuleAuthV1TokenHandler = defineHandler({
  form: v.pipe(
    v.object({
      grant_type: v.pipe(
        v.string(),
        v.description('authorization_code'),
        v.metadata({ examples: ['authorization_code'] }),
      ),
      code: v.pipe(
        v.string(),
        v.description('Authorization code received from the LINE Platform.'),
      ),
      redirect_uri: v.pipe(
        v.string(),
        v.description(
          'Specify the redirect_uri specified in the URL for authentication and authorization.',
        ),
      ),
      code_verifier: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specify when using PKCE (Proof Key for Code Exchange) defined in the OAuth 2.0 extension specification as a countermeasure against authorization code interception attacks.',
          ),
        ),
      ),
      client_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Instead of using Authorization header, you can use this parameter to specify the channel ID of the module channel.\nYou can find the channel ID of the module channel in the LINE Developers Console.\n',
          ),
        ),
      ),
      client_secret: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Instead of using Authorization header, you can use this parameter to specify the channel secret of the module channel.\nYou can find the channel secret of the module channel in the LINE Developers Console.\n',
          ),
        ),
      ),
      region: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If you specified a value for region in the URL for authentication and authorization, specify the same value.\n',
          ),
        ),
      ),
      basic_search_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If you specified a value for basic_search_id in the URL for authentication and authorization, specify the same value.',
          ),
        ),
      ),
      scope: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If you specified a value for scope in the URL for authentication and authorization, specify the same value.',
          ),
        ),
      ),
      brand_type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If you specified a value for brand_type in the URL for authentication and authorization, specify the same value.',
          ),
        ),
      ),
    }),
    v.description('request of the attachModule'),
  ),
  response: AttachModuleResponseSchema,
})
