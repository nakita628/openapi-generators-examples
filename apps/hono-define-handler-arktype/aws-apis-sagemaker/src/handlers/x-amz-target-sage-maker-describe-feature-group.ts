import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeFeatureGroupHandler } from '../routes'

export const xAmzTargetSageMakerDescribeFeatureGroupHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeFeatureGroup',
  postXAmzTargetSageMakerDescribeFeatureGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
