import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DisplayRequestSchema } from '../components'

export const displayHandler = new Hono().post(
  '/display',
  sValidator('json', Schema.toStandardSchemaV1(DisplayRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
