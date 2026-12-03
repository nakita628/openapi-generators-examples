import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SimilarityRequestSchema } from '../components'

export const similarityHandler = new Hono().post(
  '/similarity',
  tbValidator('json', SimilarityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
