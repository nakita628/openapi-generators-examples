import { Elysia } from 'elysia'
import {
  ObtainTokenRequestSchema,
  ObtainTokenResponseSchema,
  RenewTokenRequestSchema,
  RenewTokenResponseSchema,
  RevokeTokenRequestSchema,
  RevokeTokenResponseSchema,
} from '../../components/schemas'
import { Oauth2Model } from './model'

export const oauth2 = new Elysia()
  .model({
    ObtainTokenRequest: ObtainTokenRequestSchema,
    ObtainTokenResponse: ObtainTokenResponseSchema,
    RenewTokenRequest: RenewTokenRequestSchema,
    RenewTokenResponse: RenewTokenResponseSchema,
    RevokeTokenRequest: RevokeTokenRequestSchema,
    RevokeTokenResponse: RevokeTokenResponseSchema,
  })
  .post('/oauth2/clients/:client_id/access-token/renew', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: Oauth2Model.RenewTokenParams,
    body: 'RenewTokenRequest',
    response: { 200: 'RenewTokenResponse' },
    detail: {
      tags: ['OAuth'],
      summary: 'RenewToken',
      description:
        "`RenewToken` is deprecated. For information about refreshing OAuth access tokens, see\n[Migrate from Renew to Refresh OAuth Tokens](https://developer.squareup.com/docs/oauth-api/migrate-to-refresh-tokens).\n\n\nRenews an OAuth access token before it expires.\n\nOAuth access tokens besides your application's personal access token expire after __30 days__.\nYou can also renew expired tokens within __15 days__ of their expiration.\nYou cannot renew an access token that has been expired for more than 15 days.\nInstead, the associated user must re-complete the OAuth flow from the beginning.\n\n__Important:__ The `Authorization` header for this endpoint must have the\nfollowing format:\n\n```\nAuthorization: Client APPLICATION_SECRET\n```\n\nReplace `APPLICATION_SECRET` with the application secret on the Credentials\npage in the [developer dashboard](https://developer.squareup.com/apps).",
      operationId: 'RenewToken',
      security: [{ oauth2ClientSecret: [] }],
    },
  })
  .post('/oauth2/revoke', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RevokeTokenRequest',
    response: { 200: 'RevokeTokenResponse' },
    detail: {
      tags: ['OAuth'],
      summary: 'RevokeToken',
      description:
        'Revokes an access token generated with the OAuth flow.\n\nIf an account has more than one OAuth access token for your application, this\nendpoint revokes all of them, regardless of which token you specify. When an\nOAuth access token is revoked, all of the active subscriptions associated\nwith that OAuth token are canceled immediately.\n\n__Important:__ The `Authorization` header for this endpoint must have the\nfollowing format:\n\n```\nAuthorization: Client APPLICATION_SECRET\n```\n\nReplace `APPLICATION_SECRET` with the application secret on the OAuth\npage in the [developer dashboard](https://developer.squareup.com/apps).',
      operationId: 'RevokeToken',
      security: [{ oauth2ClientSecret: [] }],
    },
  })
  .post('/oauth2/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ObtainTokenRequest',
    response: { 200: 'ObtainTokenResponse' },
    detail: {
      tags: ['OAuth'],
      summary: 'ObtainToken',
      description:
        'Returns an OAuth access token.\n\nThe endpoint supports distinct methods of obtaining OAuth access tokens.\nApplications specify a method by adding the `grant_type` parameter\nin the request and also provide relevant information.\n\n__Note:__ Regardless of the method application specified,\nthe endpoint always returns two items; an OAuth access token and\na refresh token in the response.\n\n__OAuth tokens should only live on secure servers. Application clients\nshould never interact directly with OAuth tokens__.',
      operationId: 'ObtainToken',
    },
  })
