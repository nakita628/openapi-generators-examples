import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getcitystandardHandler = new Hono().get(
  '/getcitystandard',
  tbValidator('query', Type.Object({ license: Type.String(), city: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
