import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const instanceTypeHandler = new Hono()
  .get('/instance-type/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/instance-type', (c) => { throw new Error('Not implemented') })
