import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getcitymatchHandler = new Hono().get(
  '/getcitymatch',
  tbValidator('query', Type.Object({ license: Type.String(), city: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
