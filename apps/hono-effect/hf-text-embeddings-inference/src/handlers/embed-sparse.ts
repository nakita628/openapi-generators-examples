import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EmbedSparseRequestSchema } from '../components'

export const embedSparseHandler = new Hono().post(
  '/embed_sparse',
  sValidator('json', Schema.toStandardSchemaV1(EmbedSparseRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
