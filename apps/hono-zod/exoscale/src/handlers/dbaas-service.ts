import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dbaasServiceHandler = new Hono()
  .get('/dbaas-service', (c) => { throw new Error('Not implemented') })
  .delete('/dbaas-service/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
