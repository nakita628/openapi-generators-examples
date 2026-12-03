import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      repository: v.string(),
      autosubscribe: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      dryrun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
