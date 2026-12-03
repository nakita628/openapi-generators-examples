import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v12Handler = new Hono().patch(
  '/v12/deployments/:id/cancel',
  sValidator(
    'param',
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier of the deployment.'),
        v.metadata({ examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'] }),
      ),
    }),
  ),
  sValidator('query', v.partial(v.object({ teamId: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
