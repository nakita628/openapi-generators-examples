import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EmptySchema } from '../components'

export const deploymentEnvironmentsHandler = new Hono()
  .get(
    '/deploymentEnvironments',
    sValidator(
      'query',
      type({ 'owner?': 'string', 'nextToken?': 'string', 'maxResults?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/deploymentEnvironments', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/deploymentEnvironments/:deploymentEnvironmentId',
    sValidator('param', type({ deploymentEnvironmentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/deploymentEnvironments/:deploymentEnvironmentId',
    sValidator('param', type({ deploymentEnvironmentId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
