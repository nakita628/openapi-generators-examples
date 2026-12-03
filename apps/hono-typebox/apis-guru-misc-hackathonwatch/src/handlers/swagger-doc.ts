import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const swaggerDocHandler = new Hono().get(
  '/swagger_doc/:name.json',
  tbValidator('param', Type.Object({ name: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
