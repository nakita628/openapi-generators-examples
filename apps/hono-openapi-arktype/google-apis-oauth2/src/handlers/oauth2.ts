import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TokeninfoSchema, UserinfoSchema } from '../components'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/v2/tokeninfo',
    describeRoute({
      operationId: 'oauth2.tokeninfo',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TokeninfoSchema) } },
          description: 'Successful response',
        },
      },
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
        'access_token?': 'string',
        'id_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth2/v2/userinfo',
    describeRoute({
      operationId: 'oauth2.userinfo.get',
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
