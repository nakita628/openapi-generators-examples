import { t, type UnwrapSchema } from 'elysia'
import { OAuth2ClientSchema } from '../../components/schemas'

export const AdminModel = {
  listOAuth2ClientsQuery: t.Object({
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 250 })),
    page_token: t.Optional(t.String()),
    client_name: t.Optional(t.String()),
    owner: t.Optional(t.String()),
  }),
  listOAuth2ClientsResponse200: t.Array(OAuth2ClientSchema),
  getOAuth2ClientParams: t.Object({ id: t.String() }),
  setOAuth2ClientParams: t.Object({ id: t.String() }),
  deleteOAuth2ClientParams: t.Object({ id: t.String() }),
  patchOAuth2ClientParams: t.Object({ id: t.String() }),
  setOAuth2ClientLifespansParams: t.Object({ id: t.String() }),
  rotateOAuth2ClientSecretParams: t.Object({ id: t.String() }),
  deleteRotatedOAuth2ClientSecretsParams: t.Object({ id: t.String() }),
  getJsonWebKeySetParams: t.Object({ set: t.String() }),
  setJsonWebKeySetParams: t.Object({ set: t.String() }),
  createJsonWebKeySetParams: t.Object({ set: t.String() }),
  deleteJsonWebKeySetParams: t.Object({ set: t.String() }),
  getJsonWebKeyParams: t.Object({ set: t.String(), kid: t.String() }),
  setJsonWebKeyParams: t.Object({ set: t.String(), kid: t.String() }),
  deleteJsonWebKeyParams: t.Object({ set: t.String(), kid: t.String() }),
  getOAuth2ConsentRequestQuery: t.Object({ consent_challenge: t.String() }),
  acceptOAuth2ConsentRequestQuery: t.Object({ consent_challenge: t.String() }),
  rejectOAuth2ConsentRequestQuery: t.Object({ consent_challenge: t.String() }),
  acceptUserCodeRequestQuery: t.Object({ device_challenge: t.String() }),
  getOAuth2LoginRequestQuery: t.Object({ login_challenge: t.String() }),
  acceptOAuth2LoginRequestQuery: t.Object({ login_challenge: t.String() }),
  rejectOAuth2LoginRequestQuery: t.Object({ login_challenge: t.String() }),
  getOAuth2LogoutRequestQuery: t.Object({ logout_challenge: t.String() }),
  acceptOAuth2LogoutRequestQuery: t.Object({ logout_challenge: t.String() }),
  rejectOAuth2LogoutRequestQuery: t.Object({ logout_challenge: t.String() }),
  listOAuth2ConsentSessionsQuery: t.Object({
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 500, default: 250 })),
    page_token: t.Optional(t.String()),
    subject: t.String(),
    login_session_id: t.Optional(t.String()),
  }),
  revokeOAuth2ConsentSessionsQuery: t.Object({
    subject: t.Optional(t.String()),
    client: t.Optional(t.String()),
    consent_request_id: t.Optional(t.String()),
    all: t.Optional(t.Boolean()),
  }),
  revokeOAuth2LoginSessionsQuery: t.Object({
    subject: t.Optional(t.String()),
    sid: t.Optional(t.String()),
  }),
  introspectOAuth2TokenBody: t.Object({
    scope: t.Optional(
      t.String({
        description:
          'An optional, space separated list of required scopes. If the access token was not granted one of the\nscopes, the result of active will be false.',
      }),
    ),
    token: t.String({
      description:
        'The string value of the token. For access tokens, this\nis the "access_token" value returned from the token endpoint\ndefined in OAuth 2.0. For refresh tokens, this is the "refresh_token"\nvalue returned.',
    }),
  }),
  deleteOAuth2TokenQuery: t.Object({ client_id: t.String() }),
  listTrustedOAuth2JwtGrantIssuersQuery: t.Object({
    page_size: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 250 })),
    page_token: t.Optional(t.String()),
    issuer: t.Optional(t.String()),
  }),
  getTrustedOAuth2JwtGrantIssuerParams: t.Object({ id: t.String() }),
  deleteTrustedOAuth2JwtGrantIssuerParams: t.Object({ id: t.String() }),
} as const

export type AdminModel = { [k in keyof typeof AdminModel]: UnwrapSchema<(typeof AdminModel)[k]> }
