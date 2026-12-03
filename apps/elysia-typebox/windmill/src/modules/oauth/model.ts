import { t, type UnwrapSchema } from 'elysia'

export const OauthModel = {
  loginWithOauthParams: t.Object({ client_name: t.String() }),
  loginWithOauthBody: t.Object({ code: t.Optional(t.String()), state: t.Optional(t.String()) }),
  connectSlackCallbackInstanceBody: t.Object({ code: t.String(), state: t.String() }),
  connectSlackInstanceBody: t.Object({
    bot_token: t.String({ description: 'xoxb-... bot token obtained at api.slack.com/apps' }),
    team_id: t.String(),
    team_name: t.String(),
  }),
  connectCallbackParams: t.Object({ client_name: t.String() }),
  connectCallbackBody: t.Object({
    code: t.String(),
    state: t.String(),
    params: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "The callback URL's other query params, which the provider's `connect_fields` may read (QuickBooks' `realmId`)",
      }),
    ),
  }),
  listOAuthLoginsResponse200: t.Object({
    oauth: t.Array(t.Object({ type: t.String(), display_name: t.Optional(t.String()) })),
    saml: t.Optional(t.String()),
    auto_login: t.Optional(
      t.String({ description: 'provider type to auto-redirect to on login (oauth key or "saml")' }),
    ),
  }),
  listOAuthConnectsResponse200: t.Array(
    t.Object({
      name: t.String(),
      supports_client_credentials: t.Boolean(),
      supports_authorization_code: t.Boolean({
        description:
          'The instance entry declares the authorization-code grant, so users can sign in with their own account when has_shared_credentials is also true.',
      }),
      has_shared_credentials: t.Boolean({
        description:
          'The instance entry holds a client id and secret users can connect with, for sign-in or as a shared service account.',
      }),
      shares_client_credentials: t.Boolean({
        description:
          "Users may connect as the instance entry's own app with its shared client credentials, with no sign-in.",
      }),
    }),
  ),
  getOAuthConnectParams: t.Object({ client: t.String() }),
  getOAuthConnectResponse200: t.Object({
    extra_params: t.Optional(t.Object({})),
    scopes: t.Optional(t.Array(t.String())),
    grant_types: t.Optional(t.Array(t.String())),
    client_credentials_configured: t.Optional(
      t.Boolean({
        description:
          'The instance OAuth entry carries shared client-credentials, so the connect dialog can skip the bring-your-own form and run the exchange server-side',
      }),
    ),
  }),
  testOAuthClientCredentialsBody: t.Object({
    name: t.String({
      description: 'client name, the key of the entry in the instance OAuth setting',
    }),
    entry: t.Object({}, { description: 'the entry as stored in the instance OAuth setting' }),
  }),
} as const

export type OauthModel = { [k in keyof typeof OauthModel]: UnwrapSchema<(typeof OauthModel)[k]> }
