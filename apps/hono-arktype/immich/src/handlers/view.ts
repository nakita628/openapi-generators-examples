import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const viewHandler = new Hono()
  .get('/view/folder', sValidator('query', type({ path: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/view/folder/unique-paths', (c) => { throw new Error('Not implemented') })
