import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const citationsHandler = new Hono()
  .get('/citations/styles/', (c) => { throw new Error('Not implemented') })
  .get(
    '/citations/styles/:style_id/',
    tbValidator('param', Type.Object({ style_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
