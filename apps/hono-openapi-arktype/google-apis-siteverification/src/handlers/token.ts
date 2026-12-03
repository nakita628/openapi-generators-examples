import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  SiteVerificationWebResourceGettokenRequestSchema,
  SiteVerificationWebResourceGettokenResponseSchema,
} from '../components'

export const tokenHandler = new Hono().post(
  '/token',
  describeRoute({
    description: 'Get a verification token for placing on a website or domain.',
    operationId: 'siteVerification.webResource.getToken',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(SiteVerificationWebResourceGettokenResponseSchema),
          },
        },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/siteverification'],
        Oauth2c: ['https://www.googleapis.com/auth/siteverification'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/siteverification.verify_only'],
        Oauth2c: ['https://www.googleapis.com/auth/siteverification.verify_only'],
      },
    ],
    tags: ['webResource'],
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
  validator('json', SiteVerificationWebResourceGettokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
