import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v11Handler = new Hono().get(
  '/v11/deployments/:deploymentId/builds',
  sValidator(
    'param',
    v.object({
      deploymentId: v.pipe(v.string(), v.description('The deployment unique identifier')),
    }),
  ),
  sValidator('query', v.partial(v.object({ teamId: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
