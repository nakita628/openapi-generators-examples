import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const AttachModuleResponseSchema = Schema.Struct({
  bot_id: Schema.String.annotate({
    description: 'User ID of the bot on the LINE Official Account.',
  }),
  scopes: Schema.Array(Schema.String).annotate({
    description: 'Permissions (scope) granted by the LINE Official Account admin.',
  }),
}).annotate({
  description: 'Attach by operation of the module channel provider',
  jsonSchemaExternalDocs: {
    url: 'https://developers.line.biz/en/reference/partner-docs/#link-attach-by-operation-module-channel-provider',
  },
})

export type AttachModuleResponse = Schema.Schema.Type<typeof AttachModuleResponseSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const postModuleAuthV1TokenHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      grant_type: Schema.String.annotate({
        description: 'authorization_code',
        jsonSchemaExamples: ['authorization_code'],
      }),
      code: Schema.String.annotate({
        description: 'Authorization code received from the LINE Platform.',
      }),
      redirect_uri: Schema.String.annotate({
        description:
          'Specify the redirect_uri specified in the URL for authentication and authorization.',
      }),
      code_verifier: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Specify when using PKCE (Proof Key for Code Exchange) defined in the OAuth 2.0 extension specification as a countermeasure against authorization code interception attacks.',
        }),
      ),
      client_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Instead of using Authorization header, you can use this parameter to specify the channel ID of the module channel.\nYou can find the channel ID of the module channel in the LINE Developers Console.\n',
        }),
      ),
      client_secret: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Instead of using Authorization header, you can use this parameter to specify the channel secret of the module channel.\nYou can find the channel secret of the module channel in the LINE Developers Console.\n',
        }),
      ),
      region: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If you specified a value for region in the URL for authentication and authorization, specify the same value.\n',
        }),
      ),
      basic_search_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If you specified a value for basic_search_id in the URL for authentication and authorization, specify the same value.',
        }),
      ),
      scope: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If you specified a value for scope in the URL for authentication and authorization, specify the same value.',
        }),
      ),
      brand_type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If you specified a value for brand_type in the URL for authentication and authorization, specify the same value.',
        }),
      ),
    }).annotate({ description: 'request of the attachModule' }),
  ),
  response: Schema.toStandardSchemaV1(AttachModuleResponseSchema),
})
