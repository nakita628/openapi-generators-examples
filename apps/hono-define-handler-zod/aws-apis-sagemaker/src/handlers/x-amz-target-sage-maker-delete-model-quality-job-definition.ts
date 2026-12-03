import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteModelQualityJobDefinitionHandler } from '../routes'

export const xAmzTargetSageMakerDeleteModelQualityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition',
  postXAmzTargetSageMakerDeleteModelQualityJobDefinitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
