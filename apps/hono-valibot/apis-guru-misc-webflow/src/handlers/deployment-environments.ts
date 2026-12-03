import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EmptySchema } from '../components'

export const deploymentEnvironmentsHandler = new Hono()
  .get(
    '/deploymentEnvironments',
    sValidator(
      'query',
      v.partial(v.object({ owner: v.string(), nextToken: v.string(), maxResults: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/deploymentEnvironments', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/deploymentEnvironments/:deploymentEnvironmentId',
    sValidator('param', v.object({ deploymentEnvironmentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/deploymentEnvironments/:deploymentEnvironmentId',
    sValidator('param', v.object({ deploymentEnvironmentId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
