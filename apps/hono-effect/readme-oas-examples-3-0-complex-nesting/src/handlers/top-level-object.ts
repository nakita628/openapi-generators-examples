import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ObjectOfEverythingSchema } from '../components'

export const topLevelObjectHandler = new Hono().post(
  '/top-level-object/of-everything',
  sValidator('json', Schema.toStandardSchemaV1(ObjectOfEverythingSchema)),
  (c) => { throw new Error('Not implemented') },
)
