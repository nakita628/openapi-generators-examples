import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ObjectOfEverythingSchema } from '../components'

export const topLevelObjectHandler = new Hono().post(
  '/top-level-object/of-everything',
  tbValidator('json', ObjectOfEverythingSchema),
  (c) => { throw new Error('Not implemented') },
)
