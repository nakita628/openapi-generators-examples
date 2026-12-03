import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v12Handler = new Hono().patch(
  '/v12/deployments/:id/cancel',
  sValidator(
    'param',
    type({ id: type('string').describe('The unique identifier of the deployment.') }),
  ),
  sValidator('query', type({ 'teamId?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
