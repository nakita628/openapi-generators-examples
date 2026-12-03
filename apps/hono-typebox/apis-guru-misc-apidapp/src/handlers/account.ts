import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const accountHandler = new Hono()
  .post('/account', (c) => { throw new Error('Not implemented') })
  .options('/account', (c) => { throw new Error('Not implemented') })
  .get('/account/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .options('/account/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
