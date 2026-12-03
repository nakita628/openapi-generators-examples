import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceAddInstanceFleetHandler } from '../routes'

export const xAmzTargetElasticMapReduceAddInstanceFleetHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.AddInstanceFleet',
  postXAmzTargetElasticMapReduceAddInstanceFleetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
