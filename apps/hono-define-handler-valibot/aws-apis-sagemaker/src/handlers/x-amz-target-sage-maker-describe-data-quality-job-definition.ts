import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeDataQualityJobDefinitionHandler } from '../routes'

export const xAmzTargetSageMakerDescribeDataQualityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeDataQualityJobDefinition',
  postXAmzTargetSageMakerDescribeDataQualityJobDefinitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
