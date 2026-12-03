import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const typesHandler = new Hono()
  .get('/types', (c) => { throw new Error('Not implemented') })
  .get('/types/:type', sValidator('param', v.object({ type: v.string() })), (c) => { throw new Error('Not implemented') })
