import { Hono } from 'hono'
import { postXAmzTargetDataPipelineDescribeObjectsHandler } from '../routes'

export const xAmzTargetDataPipelineDescribeObjectsHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.DescribeObjects',
  postXAmzTargetDataPipelineDescribeObjectsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
