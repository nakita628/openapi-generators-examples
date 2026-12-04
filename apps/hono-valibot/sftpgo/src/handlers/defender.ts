import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const defenderHandler = new Hono()
  .get('/defender/hosts', (c) => { throw new Error('Not implemented') })
  .get('/defender/hosts/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/defender/hosts/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
