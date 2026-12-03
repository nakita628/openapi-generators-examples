import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { GetPublisherProfilesByAccountIdResponseSchema } from '../components'

export const publisherHandler = new Hono().get(
  '/publisher/:accountId/profiles',
  describeRoute({
    description: 'Gets the requested publisher profile(s) by publisher accountId.',
    operationId: 'adexchangebuyer.pubprofiles.list',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(GetPublisherProfilesByAccountIdResponseSchema) },
        },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
        Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
      },
    ],
    tags: ['pubprofiles'],
  }),
  validator(
    'param',
    z.object({
      accountId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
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
