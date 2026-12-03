import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { OauthTokenModel } from './model'

export const oauthToken = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/oauth.token', ({ query }) => { throw new Error('Not implemented') }, {
    query: OauthTokenModel.oauth_tokenQuery,
    response: {
      200: OauthTokenModel.oauth_tokenResponse200,
      default: OauthTokenModel.oauth_tokenResponsedefault,
    },
    detail: {
      tags: ['oauth'],
      description: 'Exchanges a temporary OAuth verifier code for a workspace token.',
      operationId: 'oauth_token',
      security: [{ slackAuth: ['none'] }],
    },
  })
