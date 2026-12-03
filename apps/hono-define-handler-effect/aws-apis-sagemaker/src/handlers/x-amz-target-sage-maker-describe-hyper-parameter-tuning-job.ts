import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeHyperParameterTuningJobHandler } from '../routes'

export const xAmzTargetSageMakerDescribeHyperParameterTuningJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob',
  postXAmzTargetSageMakerDescribeHyperParameterTuningJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
