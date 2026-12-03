import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v1Handler = new Hono().get(
  '/v1/nutrition',
  tbValidator('query', Type.Object({ query: Type.String({ minLength: 0, maxLength: 1500 }) })),
  (c) => { throw new Error('Not implemented') },
)
