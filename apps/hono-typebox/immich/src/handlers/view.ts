import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const viewHandler = new Hono()
  .get('/view/folder', tbValidator('query', Type.Object({ path: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/view/folder/unique-paths', (c) => { throw new Error('Not implemented') })
