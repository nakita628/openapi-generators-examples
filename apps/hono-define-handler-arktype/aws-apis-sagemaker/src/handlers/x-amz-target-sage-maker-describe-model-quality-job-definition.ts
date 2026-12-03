import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeModelQualityJobDefinitionHandler } from '../routes'

export const xAmzTargetSageMakerDescribeModelQualityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition',
  postXAmzTargetSageMakerDescribeModelQualityJobDefinitionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
