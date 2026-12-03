import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v11Handler = new Hono().get(
  '/v11/deployments/:deploymentId/builds',
  tbValidator(
    'param',
    Type.Object({ deploymentId: Type.String({ description: 'The deployment unique identifier' }) }),
  ),
  tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
