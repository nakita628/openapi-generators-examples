import { Elysia } from 'elysia'
import { TokeninfoSchema, UserinfoSchema } from '../../components/schemas'
import { Oauth2Model } from './model'

export const oauth2 = new Elysia()
  .model({ Tokeninfo: TokeninfoSchema, Userinfo: UserinfoSchema })
  .post('/oauth2/v2/tokeninfo', ({ query }) => { throw new Error('Not implemented') }, {
    query: Oauth2Model.oauth2TokeninfoQuery,
    response: { 200: 'Tokeninfo' },
    detail: { tags: [], operationId: 'oauth2.tokeninfo' },
  })
  .get('/oauth2/v2/userinfo', ({ query }) => { throw new Error('Not implemented') }, {
    query: Oauth2Model.oauth2UserinfoGetQuery,
    response: { 200: 'Userinfo' },
    detail: {
      tags: ['userinfo'],
      operationId: 'oauth2.userinfo.get',
      security: [
        { Oauth2: ['openid'], Oauth2c: ['openid'] },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.profile'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.profile'],
        },
      ],
    },
  })
