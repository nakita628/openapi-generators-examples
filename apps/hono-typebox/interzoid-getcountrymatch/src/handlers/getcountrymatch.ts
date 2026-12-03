import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getcountrymatchHandler = new Hono().get(
  '/getcountrymatch',
  tbValidator('query', Type.Object({ license: Type.String(), country: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
