import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const suffixesHandler = new Hono()
  .get('/suffixes', (c) => { throw new Error('Not implemented') })
  .get('/suffixes/:suffix', sValidator('param', v.object({ suffix: v.string() })), (c) => { throw new Error('Not implemented') })
