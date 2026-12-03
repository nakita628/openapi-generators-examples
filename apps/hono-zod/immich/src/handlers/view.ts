import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const viewHandler = new Hono()
  .get('/view/folder', sValidator('query', z.object({ path: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/view/folder/unique-paths', (c) => { throw new Error('Not implemented') })
