import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({ userToken: z.string(), accountType: z.string(), accountName: z.string() }),
  ),
  validator(
    'query',
    z.object({
      alt: z.literal('json').default('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().default(true).exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  ),
  validator('json', AccountSchema),
  (c) => { throw new Error('Not implemented') },
)
