import { Elysia } from 'elysia'
import { OauthModel } from './model'

export const oauth = new Elysia()
  .post('/oauth/register', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.postOauthRegisterBody,
    response: { 201: OauthModel.postOauthRegisterResponse201 },
    detail: { tags: ['oauth'], summary: 'Register OAuth app', operationId: 'postOauthRegister' },
  })
  .post('/oauth/device', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.postOauthDeviceBody,
    response: { 200: OauthModel.postOauthDeviceResponse200 },
    detail: {
      tags: ['oauth'],
      summary: 'Initiate device authorization',
      operationId: 'postOauthDevice',
    },
  })
  .get('/oauth/userinfo', () => { throw new Error('Not implemented') }, {
    response: { 200: OauthModel.getOauthUserinfoResponse200 },
    detail: {
      tags: ['oauth'],
      summary: 'Get user info',
      description:
        'Get information about the user. Only available through oauth access tokens. Information varies depending on the scope of the oauth app and what permissions the user granted to the oauth app.',
      operationId: 'getOauthUserinfo',
    },
  })
  .post('/oauth/userinfo', () => { throw new Error('Not implemented') }, {
    response: { 200: OauthModel.postOauthUserinfoResponse200 },
    detail: {
      tags: ['oauth'],
      summary: 'Get user info',
      description:
        'Get information about the user. Only available through oauth access tokens. Information varies depending on the scope of the oauth app and what permissions the user granted to the oauth app.',
      operationId: 'postOauthUserinfo',
    },
  })
