import { Elysia } from 'elysia'
import { UserInfoGetResponseSchema } from '../../components/schemas'
import { UserinfoModel } from './model'

export const userinfo = new Elysia()
  .model({ UserInfoGetResponse: UserInfoGetResponseSchema })
  .get('/userinfo', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserInfoGetResponse', 403: UserinfoModel.UserInfoGetResponse403 },
    detail: {
      tags: ['OAuth2'],
      summary: 'Return the identity of the authenticated user (OIDC UserInfo)',
      operationId: 'UserInfoGet',
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    },
  })
