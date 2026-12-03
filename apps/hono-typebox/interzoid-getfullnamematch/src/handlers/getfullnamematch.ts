import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getfullnamematchHandler = new Hono().get(
  '/getfullnamematch',
  tbValidator('query', Type.Object({ license: Type.String(), fullname: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
