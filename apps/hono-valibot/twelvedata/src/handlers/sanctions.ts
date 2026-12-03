import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SourceEnumSchema } from '../components'

export const sanctionsHandler = new Hono().get(
  '/sanctions/:source',
  sValidator('param', v.object({ source: SourceEnumSchema })),
  (c) => { throw new Error('Not implemented') },
)
