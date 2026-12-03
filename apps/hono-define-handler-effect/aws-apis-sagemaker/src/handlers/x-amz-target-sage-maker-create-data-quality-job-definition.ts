import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateDataQualityJobDefinitionHandler } from '../routes'

export const xAmzTargetSageMakerCreateDataQualityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateDataQualityJobDefinition',
  postXAmzTargetSageMakerCreateDataQualityJobDefinitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
