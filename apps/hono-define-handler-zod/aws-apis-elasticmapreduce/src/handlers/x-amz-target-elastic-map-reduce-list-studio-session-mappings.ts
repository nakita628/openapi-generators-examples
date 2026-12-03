import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceListStudioSessionMappingsHandler } from '../routes'

export const xAmzTargetElasticMapReduceListStudioSessionMappingsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings',
  postXAmzTargetElasticMapReduceListStudioSessionMappingsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
