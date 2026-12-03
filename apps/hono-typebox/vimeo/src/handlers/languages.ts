import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const languagesHandler = new Hono().get(
  '/languages',
  tbValidator('query', Type.Object({ filter: Type.Optional(Type.Literal('texttracks')) })),
  (c) => { throw new Error('Not implemented') },
)
