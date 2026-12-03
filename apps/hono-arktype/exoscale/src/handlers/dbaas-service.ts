import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dbaasServiceHandler = new Hono()
  .get('/dbaas-service', (c) => { throw new Error('Not implemented') })
  .delete('/dbaas-service/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
