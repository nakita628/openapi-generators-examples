import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const viewHandler = new Hono()
  .get('/view/folder', sValidator('query', v.object({ path: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/view/folder/unique-paths', (c) => { throw new Error('Not implemented') })
