import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deployTargetHandler = new Hono()
  .get('/deploy-target', (c) => { throw new Error('Not implemented') })
  .get(
    '/deploy-target/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
