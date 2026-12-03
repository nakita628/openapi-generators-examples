import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const gitignoreHandler = new Hono()
  .get('/gitignore/templates', (c) => { throw new Error('Not implemented') })
  .get('/gitignore/templates/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
