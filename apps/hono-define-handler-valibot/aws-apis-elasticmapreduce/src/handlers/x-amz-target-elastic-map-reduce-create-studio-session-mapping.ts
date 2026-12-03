import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceCreateStudioSessionMappingHandler } from '../routes'

export const xAmzTargetElasticMapReduceCreateStudioSessionMappingHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping',
  postXAmzTargetElasticMapReduceCreateStudioSessionMappingHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
