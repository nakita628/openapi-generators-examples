import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getaddressmatchHandler = new Hono().get(
  '/getaddressmatch',
  tbValidator('query', Type.Object({ license: Type.String(), address: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
