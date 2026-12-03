import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const contentJsonHandler = new Hono().get(
  '/content.json',
  tbValidator('query', Type.Object({ sql: Type.String(), _shape: Type.Literal('array') })),
  (c) => { throw new Error('Not implemented') },
)
