import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getareacodefromnumberHandler = new Hono().get(
  '/getareacodefromnumber',
  tbValidator('query', Type.Object({ license: Type.String(), number: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
