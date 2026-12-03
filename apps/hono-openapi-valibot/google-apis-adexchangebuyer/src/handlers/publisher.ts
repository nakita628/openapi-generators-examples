import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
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
