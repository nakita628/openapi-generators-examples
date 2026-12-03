import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getcompanymatchHandler = new Hono().get(
  '/getcompanymatch',
  tbValidator('query', Type.Object({ license: Type.String(), company: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
