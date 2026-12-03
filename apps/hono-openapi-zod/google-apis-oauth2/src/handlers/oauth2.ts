import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        id_token: z.string().exactOptional(),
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
