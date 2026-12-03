import { Hono } from 'hono'
import { postXAmzTargetDataPipelineValidatePipelineDefinitionHandler } from '../routes'

export const xAmzTargetDataPipelineValidatePipelineDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.ValidatePipelineDefinition',
  postXAmzTargetDataPipelineValidatePipelineDefinitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
