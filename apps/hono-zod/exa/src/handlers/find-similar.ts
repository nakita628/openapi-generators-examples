import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { FindSimilarRequestSchema } from '../components'

export const findSimilarHandler = new Hono().post(
  '/findSimilar',
  sValidator('json', FindSimilarRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
