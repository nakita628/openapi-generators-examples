import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeExperimentHandler } from '../routes'

export const xAmzTargetSageMakerDescribeExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeExperiment',
  postXAmzTargetSageMakerDescribeExperimentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
