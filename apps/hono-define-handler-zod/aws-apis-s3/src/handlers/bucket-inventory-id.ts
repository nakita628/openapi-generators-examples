import { Hono } from 'hono'
import {
  getBucketInventoryIdHandler,
  putBucketInventoryIdHandler,
  deleteBucketInventoryIdHandler,
} from '../routes'

export const bucketInventoryIdHandler = new Hono()
  .get(
    '/:Bucket#inventory&id',
    getBucketInventoryIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:Bucket#inventory&id',
    putBucketInventoryIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Bucket#inventory&id',
    deleteBucketInventoryIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
