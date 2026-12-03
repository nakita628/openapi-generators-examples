import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EmbedRequestSchema } from '../components'

export const embedHandler = new Hono().post(
  '/embed',
  sValidator('json', Schema.toStandardSchemaV1(EmbedRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
