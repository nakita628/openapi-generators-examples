import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const deployTargetHandler = new Hono()
  .get('/deploy-target', (c) => { throw new Error('Not implemented') })
  .get('/deploy-target/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
