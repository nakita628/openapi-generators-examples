import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getareacodeHandler = new Hono().get(
  '/getareacode',
  tbValidator('query', Type.Object({ license: Type.String(), areacode: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
