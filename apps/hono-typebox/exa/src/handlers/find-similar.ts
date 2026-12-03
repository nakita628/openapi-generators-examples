import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { FindSimilarRequestSchema } from '../components'

export const findSimilarHandler = new Hono().post(
  '/findSimilar',
  tbValidator('json', FindSimilarRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
