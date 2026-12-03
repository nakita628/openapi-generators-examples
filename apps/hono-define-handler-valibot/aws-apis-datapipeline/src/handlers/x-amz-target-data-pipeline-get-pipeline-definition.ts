import { Hono } from 'hono'
import { postXAmzTargetDataPipelineGetPipelineDefinitionHandler } from '../routes'

export const xAmzTargetDataPipelineGetPipelineDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.GetPipelineDefinition',
  postXAmzTargetDataPipelineGetPipelineDefinitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
