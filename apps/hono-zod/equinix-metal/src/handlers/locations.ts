import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const locationsHandler = new Hono()
  .get('/locations/metros', (c) => { throw new Error('Not implemented') })
  .get('/locations/metros/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
