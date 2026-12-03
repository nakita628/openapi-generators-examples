import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const infraHandler = new Hono()
  .get('/infra/nodes', (c) => { throw new Error('Not implemented') })
  .get('/infra/nodes/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
