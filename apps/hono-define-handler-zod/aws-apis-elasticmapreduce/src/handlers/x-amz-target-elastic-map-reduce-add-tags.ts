import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceAddTagsHandler } from '../routes'

export const xAmzTargetElasticMapReduceAddTagsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.AddTags',
  postXAmzTargetElasticMapReduceAddTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
