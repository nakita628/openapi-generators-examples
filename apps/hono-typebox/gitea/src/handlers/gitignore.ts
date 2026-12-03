import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const gitignoreHandler = new Hono()
  .get('/gitignore/templates', (c) => { throw new Error('Not implemented') })
  .get(
    '/gitignore/templates/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
