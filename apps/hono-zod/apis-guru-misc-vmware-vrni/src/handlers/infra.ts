import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const infraHandler = new Hono()
  .get('/infra/nodes', (c) => { throw new Error('Not implemented') })
  .get('/infra/nodes/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
