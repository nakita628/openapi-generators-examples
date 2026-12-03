import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EmptySchema } from '../components'

export const deploymentEnvironmentsHandler = new Hono()
  .get(
    '/deploymentEnvironments',
    tbValidator(
      'query',
      Type.Object({
        owner: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/deploymentEnvironments', tbValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/deploymentEnvironments/:deploymentEnvironmentId',
    tbValidator('param', Type.Object({ deploymentEnvironmentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/deploymentEnvironments/:deploymentEnvironmentId',
    tbValidator('param', Type.Object({ deploymentEnvironmentId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
