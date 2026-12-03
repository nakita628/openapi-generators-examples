import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getcountrystandardHandler = new Hono().get(
  '/getcountrystandard',
  tbValidator('query', Type.Object({ license: Type.String(), country: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
