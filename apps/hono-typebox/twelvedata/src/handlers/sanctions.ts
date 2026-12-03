import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SourceEnumSchema } from '../components'

export const sanctionsHandler = new Hono().get(
  '/sanctions/:source',
  tbValidator('param', Type.Object({ source: SourceEnumSchema })),
  (c) => { throw new Error('Not implemented') },
)
