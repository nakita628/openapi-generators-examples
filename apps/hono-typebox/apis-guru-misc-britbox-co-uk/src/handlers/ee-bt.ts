import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const eeBtHandler = new Hono().get(
  '/ee-bt/eligibility',
  tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
