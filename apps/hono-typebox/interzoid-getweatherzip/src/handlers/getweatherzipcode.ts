import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getweatherzipcodeHandler = new Hono().get(
  '/getweatherzipcode',
  tbValidator('query', Type.Object({ license: Type.String(), zip: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
