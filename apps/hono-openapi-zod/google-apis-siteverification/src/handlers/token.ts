import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('json', SiteVerificationWebResourceGettokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
