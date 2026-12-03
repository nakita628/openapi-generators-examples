import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const themesHandler = new Hono()
  .get('/themes', (c) => { throw new Error('Not implemented') })
  .get('/themes/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
