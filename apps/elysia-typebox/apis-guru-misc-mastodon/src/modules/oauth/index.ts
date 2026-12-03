import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { OauthModel } from './model'

export const oauth = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/oauth/authorize', ({ query }) => { throw new Error('Not implemented') }, {
    query: OauthModel.getOauthAuthorizeQuery,
    response: { 200: t.Void(), 400: 'Error' },
    detail: {
      tags: ['oauth'],
      description:
        'Displays an authorization form to the user. If approved, it will create and return an authorization code, then redirect to the desired redirect_uri, or show the authorization code if urn:ietf:wg:oauth:2.0:oob was requested. The authorization code can be used while requesting a token to obtain access to user-level methods.',
      operationId: 'getOauthAuthorize',
    },
  })
  .post('/oauth/revoke', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 403: 'Error' },
    detail: {
      tags: ['oauth'],
      description: 'Revoke an access token to make it no longer valid for use.',
      operationId: 'postOauthRevoke',
    },
  })
  .post('/oauth/token', () => { throw new Error('Not implemented') }, {
    response: { 200: OauthModel.postOauthTokenResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['oauth'],
      description: 'Returns an access token, to be used during API calls that are not public.',
      operationId: 'postOauthToken',
    },
  })
