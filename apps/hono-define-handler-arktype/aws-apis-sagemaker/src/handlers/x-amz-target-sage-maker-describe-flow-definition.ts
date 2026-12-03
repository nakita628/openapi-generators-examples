import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeFlowDefinitionHandler } from '../routes'

export const xAmzTargetSageMakerDescribeFlowDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeFlowDefinition',
  postXAmzTargetSageMakerDescribeFlowDefinitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
