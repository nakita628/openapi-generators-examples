import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { OauthV2AccessModel } from './model'

export const oauthV2Access = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/oauth.v2.access', ({ query }) => { throw new Error('Not implemented') }, {
    query: OauthV2AccessModel.oauth_v2_accessQuery,
    response: {
      200: OauthV2AccessModel.oauth_v2_accessResponse200,
      default: OauthV2AccessModel.oauth_v2_accessResponsedefault,
    },
    detail: {
      tags: ['oauth.v2', 'oauth'],
      description: 'Exchanges a temporary OAuth verifier code for an access token.',
      operationId: 'oauth_v2_access',
      security: [{ slackAuth: ['none'] }],
    },
  })
