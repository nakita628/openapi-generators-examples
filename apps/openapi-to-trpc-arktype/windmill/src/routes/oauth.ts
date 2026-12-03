import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TokenResponseSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthLoginCallbackClientName: t.procedure
    .input(type({ client_name: 'string', 'code?': 'string', 'state?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthConnectSlackCallback: t.procedure
    .input(type({ code: 'string', state: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthConnectSlackInstance: t.procedure
    .input(
      type({
        bot_token: type('string').describe('xoxb-... bot token obtained at api.slack.com/apps'),
        team_id: 'string',
        team_name: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthConnectCallbackClientName: t.procedure
    .input(
      type({
        client_name: 'string',
        code: 'string',
        state: 'string',
        'params?': type({ '[string]': 'string' }).describe(
          "The callback URL's other query params, which the provider's `connect_fields` may read (QuickBooks' `realmId`)",
        ),
      }),
    )
    .output(TokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthListLogins: t.procedure
    .output(
      type({
        oauth: type(type({ type: 'string', 'display_name?': 'string' })).array(),
        'saml?': 'string',
        'auto_login?': type('string').describe(
          'provider type to auto-redirect to on login (oauth key or "saml")',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthListConnects: t.procedure
    .output(
      type(
        type({
          name: 'string',
          supports_client_credentials: 'boolean',
          supports_authorization_code: type('boolean').describe(
            'The instance entry declares the authorization-code grant, so users can sign in with their own account when has_shared_credentials is also true.',
          ),
          has_shared_credentials: type('boolean').describe(
            'The instance entry holds a client id and secret users can connect with, for sign-in or as a shared service account.',
          ),
          shares_client_credentials: type('boolean').describe(
            "Users may connect as the instance entry's own app with its shared client credentials, with no sign-in.",
          ),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthGetConnectClient: t.procedure
    .input(type({ client: 'string' }))
    .output(
      type({
        'extra_params?': type({}),
        'scopes?': 'string[]',
        'grant_types?': 'string[]',
        'client_credentials_configured?': type('boolean').describe(
          'The instance OAuth entry carries shared client-credentials, so the connect dialog can skip the bring-your-own form and run the exchange server-side',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthTestClientCredentials: t.procedure
    .input(
      type({
        name: type('string').describe(
          'client name, the key of the entry in the instance OAuth setting',
        ),
        entry: type({}).describe('the entry as stored in the instance OAuth setting'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
