import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const validateBasicHandler = new Hono().get(
  '/validate-basic',
  tbValidator('query', Type.Object({ iban: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
