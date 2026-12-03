import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const dbaasServiceHandler = new Hono()
  .get('/dbaas-service', (c) => { throw new Error('Not implemented') })
  .delete('/dbaas-service/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
