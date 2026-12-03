import { Hono } from 'hono'
import {
  getBucketIntelligentTieringIdHandler,
  putBucketIntelligentTieringIdHandler,
  deleteBucketIntelligentTieringIdHandler,
} from '../routes'

export const bucketIntelligentTieringIdHandler = new Hono()
  .get(
    '/:Bucket#intelligent-tiering&id',
    getBucketIntelligentTieringIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#intelligent-tiering&id',
    putBucketIntelligentTieringIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Bucket#intelligent-tiering&id',
    deleteBucketIntelligentTieringIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
