import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const citationsHandler = new Hono()
  .get('/citations/styles/', (c) => { throw new Error('Not implemented') })
  .get(
    '/citations/styles/:style_id/',
    sValidator('param', v.object({ style_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
