import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const infraHandler = new Hono()
  .get('/infra/nodes', (c) => { throw new Error('Not implemented') })
  .get('/infra/nodes/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
