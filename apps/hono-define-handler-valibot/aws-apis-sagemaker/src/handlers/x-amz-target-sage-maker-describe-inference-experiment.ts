import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeInferenceExperimentHandler } from '../routes'

export const xAmzTargetSageMakerDescribeInferenceExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeInferenceExperiment',
  postXAmzTargetSageMakerDescribeInferenceExperimentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
