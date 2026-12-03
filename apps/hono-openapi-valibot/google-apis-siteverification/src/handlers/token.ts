import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('json', SiteVerificationWebResourceGettokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
