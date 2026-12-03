import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SimilarityRequestSchema } from '../components'

export const similarityHandler = new Hono().post(
  '/similarity',
  sValidator('json', Schema.toStandardSchemaV1(SimilarityRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
