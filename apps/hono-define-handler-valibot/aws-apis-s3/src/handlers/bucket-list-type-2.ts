import { Hono } from 'hono'
import { getBucketListType2Handler } from '../routes'

export const bucketListType2Handler = new Hono().get(
  '/:Bucket#list-type=2',
  getBucketListType2Handler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
