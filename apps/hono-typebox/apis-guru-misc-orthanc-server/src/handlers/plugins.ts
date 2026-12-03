import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const pluginsHandler = new Hono()
  .get('/plugins', (c) => { throw new Error('Not implemented') })
  .get('/plugins/explorer.js', (c) => { throw new Error('Not implemented') })
  .get('/plugins/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
