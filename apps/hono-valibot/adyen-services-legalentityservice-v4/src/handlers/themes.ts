import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const themesHandler = new Hono()
  .get('/themes', (c) => { throw new Error('Not implemented') })
  .get('/themes/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
