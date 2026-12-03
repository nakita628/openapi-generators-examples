import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeModelExplainabilityJobDefinitionHandler } from '../routes'

export const xAmzTargetSageMakerDescribeModelExplainabilityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition',
  postXAmzTargetSageMakerDescribeModelExplainabilityJobDefinitionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
