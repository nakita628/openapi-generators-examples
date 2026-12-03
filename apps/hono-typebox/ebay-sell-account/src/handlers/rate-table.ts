import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const rateTableHandler = new Hono().get(
  '/rate_table',
  tbValidator('query', Type.Object({ country_code: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
