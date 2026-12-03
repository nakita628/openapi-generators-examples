import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { FindSimilarRequestSchema } from '../components'

export const findSimilarHandler = new Hono().post(
  '/findSimilar',
  sValidator('json', Schema.toStandardSchemaV1(FindSimilarRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
