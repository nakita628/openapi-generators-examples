import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateModelBiasJobDefinitionHandler } from '../routes'

export const xAmzTargetSageMakerCreateModelBiasJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateModelBiasJobDefinition',
  postXAmzTargetSageMakerCreateModelBiasJobDefinitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
