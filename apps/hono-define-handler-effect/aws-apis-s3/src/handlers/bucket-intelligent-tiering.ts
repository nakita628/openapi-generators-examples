import { Hono } from 'hono'
import { getBucketIntelligentTieringHandler } from '../routes'

export const bucketIntelligentTieringHandler = new Hono().get(
  '/:Bucket#intelligent-tiering',
  getBucketIntelligentTieringHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
