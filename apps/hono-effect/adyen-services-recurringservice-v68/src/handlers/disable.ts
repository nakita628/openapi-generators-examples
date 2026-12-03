import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DisableRequestSchema } from '../components'

export const disableHandler = new Hono().post(
  '/disable',
  sValidator('json', Schema.toStandardSchemaV1(DisableRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
