import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceRemoveTagsHandler } from '../routes'

export const xAmzTargetElasticMapReduceRemoveTagsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.RemoveTags',
  postXAmzTargetElasticMapReduceRemoveTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
