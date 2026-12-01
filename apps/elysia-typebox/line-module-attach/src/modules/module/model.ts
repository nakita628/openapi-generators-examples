import { t, type UnwrapSchema } from 'elysia'

export const ModuleModel = {
  attachModuleBody: t.Object(
    {
      grant_type: t.String({ example: 'authorization_code', description: 'authorization_code' }),
      code: t.String({ description: 'Authorization code received from the LINE Platform.' }),
      redirect_uri: t.String({
        description:
          'Specify the redirect_uri specified in the URL for authentication and authorization.',
      }),
      code_verifier: t.Optional(
        t.String({
          description:
            'Specify when using PKCE (Proof Key for Code Exchange) defined in the OAuth 2.0 extension specification as a countermeasure against authorization code interception attacks.',
        }),
      ),
      client_id: t.Optional(
        t.String({
          description:
            'Instead of using Authorization header, you can use this parameter to specify the channel ID of the module channel.\nYou can find the channel ID of the module channel in the LINE Developers Console.\n',
        }),
      ),
      client_secret: t.Optional(
        t.String({
          description:
            'Instead of using Authorization header, you can use this parameter to specify the channel secret of the module channel.\nYou can find the channel secret of the module channel in the LINE Developers Console.\n',
        }),
      ),
      region: t.Optional(
        t.String({
          description:
            'If you specified a value for region in the URL for authentication and authorization, specify the same value.\n',
        }),
      ),
      basic_search_id: t.Optional(
        t.String({
          description:
            'If you specified a value for basic_search_id in the URL for authentication and authorization, specify the same value.',
        }),
      ),
      scope: t.Optional(
        t.String({
          description:
            'If you specified a value for scope in the URL for authentication and authorization, specify the same value.',
        }),
      ),
      brand_type: t.Optional(
        t.String({
          description:
            'If you specified a value for brand_type in the URL for authentication and authorization, specify the same value.',
        }),
      ),
    },
    { description: 'request of the attachModule' },
  ),
} as const

export type ModuleModel = { [k in keyof typeof ModuleModel]: UnwrapSchema<(typeof ModuleModel)[k]> }
