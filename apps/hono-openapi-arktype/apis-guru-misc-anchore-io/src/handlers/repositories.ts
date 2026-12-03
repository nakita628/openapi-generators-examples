import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      repository: 'string',
      'autosubscribe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dryrun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  validator('header', type({ 'x-anchore-account?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
