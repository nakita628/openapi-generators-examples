import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v11Handler = new Hono().get(
  '/v11/deployments/:deploymentId/builds',
  sValidator(
    'param',
    type({ deploymentId: type('string').describe('The deployment unique identifier') }),
  ),
  sValidator('query', type({ 'teamId?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
