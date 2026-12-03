import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SourceEnumSchema } from '../components'

export const sanctionsHandler = new Hono().get(
  '/sanctions/:source',
  sValidator('param', type({ source: SourceEnumSchema })),
  (c) => { throw new Error('Not implemented') },
)
