import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SubscriptionListSchema } from '../components'

export const repositoriesHandler = new Hono().post(
  '/repositories',
  describeRoute({
    description: '',
    operationId: 'add_repository',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(SubscriptionListSchema) } },
        description: 'Repository and discovered tags added',
      },
    },
    summary: 'Add repository to watch',
    tags: ['Repository Credentials'],
  }),
  validator(
    'query',
    z.object({
      repository: z.string(),
      autosubscribe: z.stringbool().exactOptional(),
      dryrun: z.stringbool().exactOptional(),
    }),
  ),
  validator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
