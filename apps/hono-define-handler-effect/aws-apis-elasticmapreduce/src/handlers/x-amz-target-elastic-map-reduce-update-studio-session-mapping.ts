import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceUpdateStudioSessionMappingHandler } from '../routes'

export const xAmzTargetElasticMapReduceUpdateStudioSessionMappingHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping',
  postXAmzTargetElasticMapReduceUpdateStudioSessionMappingHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
