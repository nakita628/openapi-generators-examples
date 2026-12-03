import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceDeleteStudioSessionMappingHandler } from '../routes'

export const xAmzTargetElasticMapReduceDeleteStudioSessionMappingHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping',
  postXAmzTargetElasticMapReduceDeleteStudioSessionMappingHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
