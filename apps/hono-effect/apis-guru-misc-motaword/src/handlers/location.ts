import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { LocationUpdateContentSchema } from '../components'

export const locationHandler = new Hono().post(
  '/location',
  sValidator('json', Schema.toStandardSchemaV1(LocationUpdateContentSchema)),
  (c) => { throw new Error('Not implemented') },
)
