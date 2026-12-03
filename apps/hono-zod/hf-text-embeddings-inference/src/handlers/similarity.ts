import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SimilarityRequestSchema } from '../components'

export const similarityHandler = new Hono().post(
  '/similarity',
  sValidator('json', SimilarityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
