import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RerankRequestSchema } from '../components'

export const rerankHandler = new Hono().post(
  '/rerank',
  sValidator('json', Schema.toStandardSchemaV1(RerankRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
