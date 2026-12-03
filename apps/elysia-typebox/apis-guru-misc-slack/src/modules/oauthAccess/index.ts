import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { OauthAccessModel } from './model'

export const oauthAccess = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/oauth.access', ({ query }) => { throw new Error('Not implemented') }, {
    query: OauthAccessModel.oauth_accessQuery,
    response: {
      200: OauthAccessModel.oauth_accessResponse200,
      default: OauthAccessModel.oauth_accessResponsedefault,
    },
    detail: {
      tags: ['oauth'],
      description: 'Exchanges a temporary OAuth verifier code for an access token.',
      operationId: 'oauth_access',
      security: [{ slackAuth: ['none'] }],
    },
  })
