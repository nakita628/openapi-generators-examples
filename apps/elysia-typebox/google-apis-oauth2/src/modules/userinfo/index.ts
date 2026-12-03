import { Elysia } from 'elysia'
import { UserinfoSchema } from '../../components/schemas'
import { UserinfoModel } from './model'

export const userinfo = new Elysia()
  .model({ Userinfo: UserinfoSchema })
  .get('/userinfo/v2/me', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserinfoModel.oauth2UserinfoV2MeGetQuery,
    response: { 200: 'Userinfo' },
    detail: {
      tags: ['userinfo'],
      operationId: 'oauth2.userinfo.v2.me.get',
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
