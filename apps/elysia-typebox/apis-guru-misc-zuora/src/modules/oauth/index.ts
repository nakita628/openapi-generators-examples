import { Elysia, t } from 'elysia'
import { OauthModel } from './model'

export const oauth = new Elysia().post('/oauth/token', ({ headers, body }) => { throw new Error('Not implemented') }, {
  headers: OauthModel.createTokenHeaders,
  body: OauthModel.createTokenBody,
  response: { 200: t.Void(), 429: t.Void() },
  detail: {
    tags: ['OAuth'],
    summary: 'Create an OAuth token',
    description:
      'Creates a bearer token that enables an OAuth client to authenticate with the Zuora REST API. The OAuth client must have been created using the Zuora UI. See [Authentication](https://www.zuora.com/developer/api-reference/#section/Authentication) for more information.\n\n**Note:** When using this operation, do not set any authentication headers such as `Authorization`, `apiAccessKeyId`, or `apiSecretAccessKey`.\n\nYou should not use this operation to generate a large number of bearer tokens in a short period of time; each token should be used until it expires. If you receive a 429 Too Many Requests response when using this operation, reduce the frequency of requests. This endpoint is rate limited by IP address. The rate limit is 100 requests per minute.\n',
    operationId: 'createToken',
  },
})
