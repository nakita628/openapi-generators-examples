import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const validateHandler = new Hono().get(
  '/validate',
  tbValidator('query', Type.Object({ iban: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
