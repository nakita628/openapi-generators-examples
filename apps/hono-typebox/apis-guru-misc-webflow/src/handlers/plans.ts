import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EmptySchema } from '../components'

export const plansHandler = new Hono()
  .get(
    '/plans',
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
  .options('/plans', tbValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/plans/:planId', tbValidator('param', Type.Object({ planId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .options(
    '/plans/:planId',
    tbValidator('param', Type.Object({ planId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
