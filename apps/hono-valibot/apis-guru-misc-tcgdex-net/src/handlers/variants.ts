import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const variantsHandler = new Hono()
  .get('/variants', (c) => { throw new Error('Not implemented') })
  .get('/variants/:variant', sValidator('param', v.object({ variant: v.string() })), (c) => { throw new Error('Not implemented') })
