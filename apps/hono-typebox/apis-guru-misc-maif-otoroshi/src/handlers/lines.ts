import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const linesHandler = new Hono()
  .get('/lines', (c) => { throw new Error('Not implemented') })
  .get(
    '/lines/:line/services',
    tbValidator('param', Type.Object({ line: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
