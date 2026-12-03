import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EmptySchema } from '../components'

export const deploymentEnvironmentsHandler = new Hono()
  .get(
    '/deploymentEnvironments',
    sValidator(
      'query',
      z.object({
        owner: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/deploymentEnvironments', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/deploymentEnvironments/:deploymentEnvironmentId',
    sValidator('param', z.object({ deploymentEnvironmentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/deploymentEnvironments/:deploymentEnvironmentId',
    sValidator('param', z.object({ deploymentEnvironmentId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
