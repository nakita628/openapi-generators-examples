import { Elysia, t } from 'elysia'
import { OauthGrantTypeSchema, OauthTokenTypeHintSchema } from '../../components/schemas'
import { Oauth2Model } from './model'

export const oauth2 = new Elysia()
  .model({ OauthGrantType: OauthGrantTypeSchema, OauthTokenTypeHint: OauthTokenTypeHintSchema })
  .post('/oauth2/tokens', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: Oauth2Model.oauthGenerateTokensHeaders,
    body: Oauth2Model.oauthGenerateTokensBody,
    response: { 200: Oauth2Model.oauthGenerateTokensResponse200, 429: t.Void() },
    detail: {
      tags: ['OAuth API'],
      summary: 'Generate tokens',
      description:
        "Exchange the authorization code you received from the [Authorize endpoint](oauth-authorize) for an 'access token'\nAPI credential, with which you can communicate with the Mollie API on behalf of the consenting merchant.\n\nThis endpoint can only be accessed using **OAuth client credentials**.",
      operationId: 'oauth-generate-tokens',
      security: [{ basicAuth: [] }],
    },
  })
  .delete('/oauth2/tokens', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: Oauth2Model.oauthRevokeTokensHeaders,
    body: Oauth2Model.oauthRevokeTokensBody,
    response: { 204: t.Void(), 429: t.Void() },
    detail: {
      tags: ['OAuth API'],
      summary: 'Revoke tokens',
      description:
        'Revoke an access token or refresh token. Once revoked, the token can no longer be used.\n\nRevoking a refresh token revokes all access tokens that were created using the same authorization.\n\nThis endpoint can only be accessed using **OAuth client credentials**.',
      operationId: 'oauth-revoke-tokens',
      security: [{ basicAuth: [] }],
    },
  })
