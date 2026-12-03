import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SourceEnumSchema } from '../components'

export const sanctionsHandler = new Hono().get(
  '/sanctions/:source',
  sValidator('param', z.object({ source: SourceEnumSchema })),
  (c) => { throw new Error('Not implemented') },
)
