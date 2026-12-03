import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { MultischemaOfEverythingSchema } from '../components'

export const multischemaHandler = new Hono().post(
  '/multischema/of-everything',
  sValidator('json', Schema.toStandardSchemaV1(MultischemaOfEverythingSchema)),
  (c) => { throw new Error('Not implemented') },
)
