import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PurgeSchema } from '../components'

export const purgeHandler = new Hono().post(
  '/purge',
  sValidator('json', Schema.toStandardSchemaV1(PurgeSchema)),
  (c) => { throw new Error('Not implemented') },
)
