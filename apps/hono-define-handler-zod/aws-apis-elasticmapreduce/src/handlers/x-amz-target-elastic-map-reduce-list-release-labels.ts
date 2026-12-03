import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceListReleaseLabelsHandler } from '../routes'

export const xAmzTargetElasticMapReduceListReleaseLabelsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListReleaseLabels',
  postXAmzTargetElasticMapReduceListReleaseLabelsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
