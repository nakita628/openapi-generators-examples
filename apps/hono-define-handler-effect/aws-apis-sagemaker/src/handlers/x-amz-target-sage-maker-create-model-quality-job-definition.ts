import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateModelQualityJobDefinitionHandler } from '../routes'

export const xAmzTargetSageMakerCreateModelQualityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateModelQualityJobDefinition',
  postXAmzTargetSageMakerCreateModelQualityJobDefinitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
