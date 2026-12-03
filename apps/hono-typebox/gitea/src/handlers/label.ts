import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const labelHandler = new Hono()
  .get('/label/templates', (c) => { throw new Error('Not implemented') })
  .get(
    '/label/templates/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
