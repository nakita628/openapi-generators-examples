import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EmbedAllRequestSchema } from '../components'

export const embedAllHandler = new Hono().post(
  '/embed_all',
  sValidator('json', Schema.toStandardSchemaV1(EmbedAllRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
