import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
          access_token: v.string(),
          id_token: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
