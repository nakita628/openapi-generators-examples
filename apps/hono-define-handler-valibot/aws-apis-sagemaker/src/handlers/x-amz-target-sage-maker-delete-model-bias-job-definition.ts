import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteModelBiasJobDefinitionHandler } from '../routes'

export const xAmzTargetSageMakerDeleteModelBiasJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteModelBiasJobDefinition',
  postXAmzTargetSageMakerDeleteModelBiasJobDefinitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
