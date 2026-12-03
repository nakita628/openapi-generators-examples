import { Hono } from 'hono'
import { postXAmzTargetDataPipelineDescribePipelinesHandler } from '../routes'

export const xAmzTargetDataPipelineDescribePipelinesHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.DescribePipelines',
  postXAmzTargetDataPipelineDescribePipelinesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
