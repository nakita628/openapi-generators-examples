import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceGetStudioSessionMappingHandler } from '../routes'

export const xAmzTargetElasticMapReduceGetStudioSessionMappingHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping',
  postXAmzTargetElasticMapReduceGetStudioSessionMappingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
