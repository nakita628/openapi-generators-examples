import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const individualHandler = new Hono()
  .get('/individual/pedigree/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/individual/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
