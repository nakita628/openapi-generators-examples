import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AttachModuleResponseSchema = z
  .object({
    bot_id: z.string().meta({ description: 'User ID of the bot on the LINE Official Account.' }),
    scopes: z
      .array(z.string())
      .meta({ description: 'Permissions (scope) granted by the LINE Official Account admin.' }),
  })
  .meta({
    description: 'Attach by operation of the module channel provider',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#link-attach-by-operation-module-channel-provider',
    },
  })

export type AttachModuleResponse = z.infer<typeof AttachModuleResponseSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const postModuleAuthV1TokenHandler = defineHandler({
  form: z
    .object({
      grant_type: z
        .string()
        .meta({ description: 'authorization_code', examples: ['authorization_code'] }),
      code: z.string().meta({ description: 'Authorization code received from the LINE Platform.' }),
      redirect_uri: z
        .string()
        .meta({
          description:
            'Specify the redirect_uri specified in the URL for authentication and authorization.',
        }),
      code_verifier: z
        .string()
        .meta({
          description:
            'Specify when using PKCE (Proof Key for Code Exchange) defined in the OAuth 2.0 extension specification as a countermeasure against authorization code interception attacks.',
        })
        .exactOptional(),
      client_id: z
        .string()
        .meta({
          description:
            'Instead of using Authorization header, you can use this parameter to specify the channel ID of the module channel.\nYou can find the channel ID of the module channel in the LINE Developers Console.\n',
        })
        .exactOptional(),
      client_secret: z
        .string()
        .meta({
          description:
            'Instead of using Authorization header, you can use this parameter to specify the channel secret of the module channel.\nYou can find the channel secret of the module channel in the LINE Developers Console.\n',
        })
        .exactOptional(),
      region: z
        .string()
        .meta({
          description:
            'If you specified a value for region in the URL for authentication and authorization, specify the same value.\n',
        })
        .exactOptional(),
      basic_search_id: z
        .string()
        .meta({
          description:
            'If you specified a value for basic_search_id in the URL for authentication and authorization, specify the same value.',
        })
        .exactOptional(),
      scope: z
        .string()
        .meta({
          description:
            'If you specified a value for scope in the URL for authentication and authorization, specify the same value.',
        })
        .exactOptional(),
      brand_type: z
        .string()
        .meta({
          description:
            'If you specified a value for brand_type in the URL for authentication and authorization, specify the same value.',
        })
        .exactOptional(),
    })
    .meta({ description: 'request of the attachModule' }),
  response: AttachModuleResponseSchema,
})
