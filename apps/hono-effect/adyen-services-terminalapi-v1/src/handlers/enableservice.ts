import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EnableServiceRequestSchema } from '../components'

export const enableserviceHandler = new Hono().post(
  '/enableservice',
  sValidator('json', Schema.toStandardSchemaV1(EnableServiceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
