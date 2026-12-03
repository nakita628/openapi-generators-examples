import { Hono } from 'hono'
import { postXAmzTargetElasticMapReduceModifyInstanceFleetHandler } from '../routes'

export const xAmzTargetElasticMapReduceModifyInstanceFleetHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet',
  postXAmzTargetElasticMapReduceModifyInstanceFleetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
