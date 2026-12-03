import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getzipcodeinfoHandler = new Hono().get(
  '/getzipcodeinfo',
  tbValidator('query', Type.Object({ license: Type.String(), zip: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
