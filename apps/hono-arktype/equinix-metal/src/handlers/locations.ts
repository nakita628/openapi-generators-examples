import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const locationsHandler = new Hono()
  .get('/locations/metros', (c) => { throw new Error('Not implemented') })
  .get('/locations/metros/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
