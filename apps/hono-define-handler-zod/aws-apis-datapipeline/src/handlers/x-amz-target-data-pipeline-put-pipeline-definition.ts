import { Hono } from 'hono'
import { postXAmzTargetDataPipelinePutPipelineDefinitionHandler } from '../routes'

export const xAmzTargetDataPipelinePutPipelineDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.PutPipelineDefinition',
  postXAmzTargetDataPipelinePutPipelineDefinitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
