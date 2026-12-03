import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const infraHandler = new Hono()
  .get('/infra/nodes', (c) => { throw new Error('Not implemented') })
  .get('/infra/nodes/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
