import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteDataQualityJobDefinitionHandler } from '../routes'

export const xAmzTargetSageMakerDeleteDataQualityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition',
  postXAmzTargetSageMakerDeleteDataQualityJobDefinitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
