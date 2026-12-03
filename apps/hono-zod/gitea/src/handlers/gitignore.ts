import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const gitignoreHandler = new Hono()
  .get('/gitignore/templates', (c) => { throw new Error('Not implemented') })
  .get('/gitignore/templates/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
