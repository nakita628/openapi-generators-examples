import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const searchHandler = new Hono().get(
  '/search/contacts-lists?q=:q',
  tbValidator('param', Type.Object({ q: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
