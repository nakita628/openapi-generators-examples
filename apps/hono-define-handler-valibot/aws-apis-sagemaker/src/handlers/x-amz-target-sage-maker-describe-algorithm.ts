import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeAlgorithmHandler } from '../routes'

export const xAmzTargetSageMakerDescribeAlgorithmHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeAlgorithm',
  postXAmzTargetSageMakerDescribeAlgorithmHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
