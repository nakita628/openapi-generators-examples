import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AccountSchema } from '../components'

export const accountsHandler = new Hono().post(
  '/accounts/:userToken/:accountType/:accountName',
  describeRoute({
    description: 'Inserts a new account for a user',
    operationId: 'mirror.accounts.insert',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(AccountSchema) } },
        description: 'Successful response',
      },
    },
    tags: ['accounts'],
  }),
  validator(
    'param',
    v.object({ userToken: v.string(), accountType: v.string(), accountName: v.string() }),
  ),
  validator(
    'query',
    v.object({
      alt: v.optional(v.literal('json'), 'json'),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
    }),
  ),
  validator('json', AccountSchema),
  (c) => { throw new Error('Not implemented') },
)
