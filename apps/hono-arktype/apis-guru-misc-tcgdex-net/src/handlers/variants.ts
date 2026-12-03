import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const variantsHandler = new Hono()
  .get('/variants', (c) => { throw new Error('Not implemented') })
  .get('/variants/:variant', sValidator('param', type({ variant: 'string' })), (c) => { throw new Error('Not implemented') })
