import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeModelBiasJobDefinitionHandler } from '../routes'

export const xAmzTargetSageMakerDescribeModelBiasJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition',
  postXAmzTargetSageMakerDescribeModelBiasJobDefinitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
