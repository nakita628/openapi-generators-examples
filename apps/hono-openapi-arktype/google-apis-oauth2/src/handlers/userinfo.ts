import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { UserinfoSchema } from '../components'

export const userinfoHandler = new Hono().get(
  '/userinfo/v2/me',
  describeRoute({
    operationId: 'oauth2.userinfo.v2.me.get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(UserinfoSchema) } },
        description: 'Successful response',
      },
    },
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
    tags: ['userinfo'],
  }),
  validator(
    'query',
    type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
